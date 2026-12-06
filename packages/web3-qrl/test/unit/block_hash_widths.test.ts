/*
This file is part of web3.js.

web3.js is free software: you can redistribute it and/or modify
it under the terms of the GNU Lesser General Public License as published by
the Free Software Foundation, either version 3 of the License, or
(at your option) any later version.

web3.js is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
GNU Lesser General Public License for more details.

You should have received a copy of the GNU Lesser General Public License
along with web3.js.  If not, see <http://www.gnu.org/licenses/>.
*/

import { Web3Context, Web3PromiEvent, Web3SubscriptionManager } from '@theqrl/web3-core';
import { InvalidResponseError } from '@theqrl/web3-errors';
import {
	BlockHeaderOutput,
	DataFormat,
	DEFAULT_RETURN_FORMAT as fmt,
	FMT_BYTES,
	FMT_NUMBER,
	QRLExecutionAPI,
	TransactionReceipt,
} from '@theqrl/web3-types';
import { hexToBytes } from '@theqrl/web3-utils';
import { Web3ValidatorError } from '@theqrl/web3-validator';
import * as rpc from '../../src/rpc_method_wrappers';
import { SendTransactionEvents } from '../../src/types';
import { watchTransactionForConfirmations } from '../../src/utils/watch_transaction_for_confirmations';
import { NewHeadsSubscription } from '../../src/web3_subscriptions';
import { goQrlBlock, goQrlReceipt } from '../fixtures/go_qrl_replies';

// go-qrl hashes blocks with Keccak-512: the block hash, the parent hash and the header's trie
// roots are 64 bytes, as are transaction hashes and `prevRandao`.
const BLOCK_HASH_FIELDS = [
	'hash',
	'parentHash',
	'stateRoot',
	'transactionsRoot',
	'receiptsRoot',
	'withdrawalsRoot',
] as const;
const HASH_32 = `0x${'ab'.repeat(32)}`;

const node = (reply: unknown) => {
	const request = jest.fn().mockResolvedValue(reply);
	return { request, context: new Web3Context<QRLExecutionAPI>({ provider: { request } }) };
};
const requestOf = (request: jest.Mock) =>
	(request.mock.calls as [{ method: string; params: unknown[] }][]).map(
		([{ method, params }]) => ({ method, params }),
	);
// The header go-qrl sends for `newHeads`: the block without its body.
const {
	size: _size,
	transactions: _transactions,
	withdrawals: _withdrawals,
	...goQrlHeader
} = goQrlBlock;

describe('64-byte block hashes', () => {
	it('uses go-qrl vectors with 64-byte block hashes and 64-byte transaction hashes', () => {
		for (const field of BLOCK_HASH_FIELDS)
			expect(hexToBytes(goQrlBlock[field])).toHaveLength(64);
		expect(hexToBytes(goQrlBlock.prevRandao)).toHaveLength(64);
		expect(hexToBytes(goQrlBlock.transactions[0])).toHaveLength(64);
		expect(hexToBytes(goQrlReceipt.blockHash)).toHaveLength(64);
		expect(hexToBytes(goQrlReceipt.logs[0].blockHash)).toHaveLength(64);
		expect(hexToBytes(goQrlReceipt.transactionHash)).toHaveLength(64);
	});

	describe('getBlock', () => {
		it.each([
			['a hex string', goQrlBlock.hash],
			['upper-case hex', `0x${goQrlBlock.hash.slice(2).toUpperCase()}`],
			['a Uint8Array', hexToBytes(goQrlBlock.hash)],
		])('requests a 64-byte hash given as %s by hash', async (_, requested) => {
			const { request, context } = node(goQrlBlock);
			const block = await rpc.getBlock(context, requested, false, fmt);
			expect(requestOf(request)).toEqual([
				{
					method: 'qrl_getBlockByHash',
					params: [
						typeof requested === 'string' ? requested.toLowerCase() : goQrlBlock.hash,
						false,
					],
				},
			]);
			for (const field of BLOCK_HASH_FIELDS) expect(block[field]).toBe(goQrlBlock[field]);
			expect(block.prevRandao).toBe(goQrlBlock.prevRandao);
			expect(block.transactions).toEqual(goQrlBlock.transactions);
		});

		it('returns 64-byte block hashes and a 64-byte prevRandao as byte arrays', async () => {
			const block = await rpc.getBlock(node(goQrlBlock).context, 'latest', false, {
				number: FMT_NUMBER.BIGINT,
				bytes: FMT_BYTES.UINT8ARRAY,
			});
			for (const field of BLOCK_HASH_FIELDS) {
				expect(block[field]).toEqual(hexToBytes(goQrlBlock[field]));
				expect(block[field]).toHaveLength(64);
			}
			expect(block.prevRandao).toHaveLength(64);
		});

		it('requests a 32-byte hex string by number, not by hash', async () => {
			// eslint-disable-next-line no-null/no-null -- the node knows no such block
			const { request, context } = node(null);
			await expect(rpc.getBlock(context, HASH_32, false, fmt)).resolves.toBeNull();
			expect(requestOf(request)).toEqual([
				{ method: 'qrl_getBlockByNumber', params: [HASH_32, false] },
			]);
		});

		it('refuses a 32-byte Uint8Array before any request', async () => {
			const { request, context } = node(goQrlBlock);
			await expect(
				rpc.getBlock(context, hexToBytes(HASH_32), false, fmt),
			).rejects.toBeInstanceOf(Web3ValidatorError);
			expect(request).not.toHaveBeenCalled();
		});

		it.each(BLOCK_HASH_FIELDS)('rejects a block whose %s is 32 bytes', async field => {
			const { context } = node({ ...goQrlBlock, [field]: HASH_32 });
			await expect(rpc.getBlock(context, 'latest', false, fmt)).rejects.toThrow(
				InvalidResponseError,
			);
			await expect(rpc.getBlock(context, 'latest', false, fmt)).rejects.toThrow(
				`result.${field} (bytes64)`,
			);
		});

		it('rejects a 32-byte prevRandao and 32-byte transaction hashes', async () => {
			await expect(
				rpc.getBlock(
					node({ ...goQrlBlock, prevRandao: HASH_32 }).context,
					'latest',
					false,
					fmt,
				),
			).rejects.toThrow('result.prevRandao (bytes64)');
			await expect(
				rpc.getBlock(
					node({ ...goQrlBlock, transactions: [HASH_32] }).context,
					'latest',
					false,
					fmt,
				),
			).rejects.toThrow(InvalidResponseError);
		});
	});

	describe('getBlockTransactionCount and getTransactionFromBlock', () => {
		const transaction = {
			hash: goQrlBlock.transactions[0],
			blockHash: goQrlBlock.hash,
			blockNumber: goQrlBlock.number,
			transactionIndex: '0x0',
		};

		it('request a 64-byte hash by hash', async () => {
			const count = node('0x1');
			await expect(
				rpc.getBlockTransactionCount(count.context, goQrlBlock.hash, fmt),
			).resolves.toBe(BigInt(1));
			expect(requestOf(count.request)).toEqual([
				{ method: 'qrl_getBlockTransactionCountByHash', params: [goQrlBlock.hash] },
			]);

			const byIndex = node(transaction);
			await expect(
				rpc.getTransactionFromBlock(byIndex.context, goQrlBlock.hash, 0, fmt),
			).resolves.toMatchObject({
				hash: transaction.hash,
				blockHash: goQrlBlock.hash,
			});
			expect(requestOf(byIndex.request)).toEqual([
				{
					method: 'qrl_getTransactionByBlockHashAndIndex',
					params: [goQrlBlock.hash, '0x0'],
				},
			]);
		});

		it('request a 32-byte value by number', async () => {
			const count = node('0x1');
			await rpc.getBlockTransactionCount(count.context, HASH_32, fmt);
			expect(requestOf(count.request)).toEqual([
				{ method: 'qrl_getBlockTransactionCountByNumber', params: [HASH_32] },
			]);

			// eslint-disable-next-line no-null/no-null -- the node knows no such block
			const byIndex = node(null);
			await rpc.getTransactionFromBlock(byIndex.context, HASH_32, 0, fmt);
			expect(requestOf(byIndex.request)).toEqual([
				{
					method: 'qrl_getTransactionByBlockNumberAndIndex',
					params: [HASH_32, '0x0'],
				},
			]);
		});

		it('reject a transaction whose block hash or own hash is 32 bytes', async () => {
			await expect(
				rpc.getTransactionFromBlock(
					node({ ...transaction, blockHash: HASH_32 }).context,
					'latest',
					0,
					fmt,
				),
			).rejects.toThrow('result.blockHash (bytes64)');
			await expect(
				rpc.getTransactionFromBlock(
					node({ ...transaction, hash: HASH_32 }).context,
					'latest',
					0,
					fmt,
				),
			).rejects.toThrow('result.hash (bytes64)');
		});
	});

	describe('receipts and logs', () => {
		it('reads a go-qrl receipt with its logs', async () => {
			const receipt = await rpc.getTransactionReceipt(
				node(goQrlReceipt).context,
				goQrlReceipt.transactionHash,
				fmt,
			);
			expect(receipt).toMatchObject({
				blockHash: goQrlReceipt.blockHash,
				transactionHash: goQrlReceipt.transactionHash,
				logs: [
					{
						blockHash: goQrlReceipt.blockHash,
						transactionHash: goQrlReceipt.transactionHash,
					},
				],
			});
		});

		it('rejects a receipt or a log whose block hash is 32 bytes', async () => {
			await expect(
				rpc.getTransactionReceipt(
					node({ ...goQrlReceipt, blockHash: HASH_32 }).context,
					goQrlReceipt.transactionHash,
					fmt,
				),
			).rejects.toThrow('result.blockHash (bytes64)');
			await expect(
				rpc.getTransactionReceipt(
					node({
						...goQrlReceipt,
						logs: [{ ...goQrlReceipt.logs[0], blockHash: HASH_32 }],
					}).context,
					goQrlReceipt.transactionHash,
					fmt,
				),
			).rejects.toThrow(InvalidResponseError);
		});

		it('reads go-qrl logs, with the block hash filter passed through', async () => {
			const { request, context } = node(goQrlReceipt.logs);
			const logs = await rpc.getLogs(context, { blockHash: goQrlReceipt.blockHash }, fmt);
			expect(logs).toHaveLength(1);
			expect(logs[0]).toMatchObject({ blockHash: goQrlReceipt.blockHash });
			expect(requestOf(request)[0].params[0]).toMatchObject({
				blockHash: goQrlReceipt.blockHash,
			});
			await expect(
				rpc.getLogs(
					node([{ ...goQrlReceipt.logs[0], blockHash: HASH_32 }]).context,
					{},
					fmt,
				),
			).rejects.toThrow('result.blockHash (bytes64)');
		});
	});

	describe('getTransaction and getTransactionReceipt', () => {
		const hash = goQrlReceipt.transactionHash;
		// `format` left-pads a short value to 64 bytes, so the request would name another
		// transaction and the reply check would compare against the padded value.
		const refused: [string, string | Uint8Array][] = [
			['a 32-byte hex string', HASH_32],
			['a 32-byte Uint8Array', hexToBytes(HASH_32)],
			['a 20-byte hex string', `0x${'ab'.repeat(20)}`],
			['an odd-length hex string', `0x${'a'.repeat(127)}`],
			['an empty hex string', '0x'],
			['a 65-byte hex string', `0x${'ab'.repeat(65)}`],
		];

		it.each(refused)('refuse %s before any request', async (_, value) => {
			// eslint-disable-next-line no-null/no-null -- the node knows no such transaction
			const { request, context } = node(null);
			await expect(rpc.getTransaction(context, value, fmt)).rejects.toBeInstanceOf(
				Web3ValidatorError,
			);
			await expect(rpc.getTransactionReceipt(context, value, fmt)).rejects.toBeInstanceOf(
				Web3ValidatorError,
			);
			expect(request).not.toHaveBeenCalled();
		});

		it.each([
			['a hex string', hash],
			['a Uint8Array', hexToBytes(hash)],
		])('send a 64-byte hash given as %s unchanged', async (_, value) => {
			// eslint-disable-next-line no-null/no-null -- the node knows no such transaction
			const { request, context } = node(null);
			await expect(rpc.getTransaction(context, value, fmt)).resolves.toBeNull();
			await expect(rpc.getTransactionReceipt(context, value, fmt)).resolves.toBeNull();
			expect(requestOf(request)).toEqual([
				{ method: 'qrl_getTransactionByHash', params: [hash] },
				{ method: 'qrl_getTransactionReceipt', params: [hash] },
			]);
		});
	});

	describe('newHeads', () => {
		const subscribe = () => {
			const manager = new Web3SubscriptionManager({ on: jest.fn() } as never, {});
			const subscription = new NewHeadsSubscription({}, { subscriptionManager: manager });
			const data = jest.fn<void, [BlockHeaderOutput]>();
			const errors = jest.fn<void, [Error]>();
			subscription.on('data', data);
			subscription.on('error', errors);
			return { subscription, data, errors };
		};

		it('delivers a go-qrl header', () => {
			const { subscription, data, errors } = subscribe();
			subscription._processSubscriptionResult(goQrlHeader as never);
			expect(errors).not.toHaveBeenCalled();
			expect(data).toHaveBeenCalledTimes(1);
			const [[header]] = data.mock.calls;
			for (const field of BLOCK_HASH_FIELDS) expect(header[field]).toBe(goQrlBlock[field]);
			expect(header.prevRandao).toBe(goQrlBlock.prevRandao);
			expect(header.number).toBe(BigInt(1));
		});

		it.each(BLOCK_HASH_FIELDS)('reports a header whose %s is 32 bytes', field => {
			const { subscription, data, errors } = subscribe();
			subscription._processSubscriptionResult({ ...goQrlHeader, [field]: HASH_32 } as never);
			expect(data).not.toHaveBeenCalled();
			expect(errors).toHaveBeenCalledWith(expect.any(InvalidResponseError));
		});
	});

	describe('confirmations', () => {
		const watch = (receipt: unknown) => {
			const { context } = node(undefined);
			// The receipt's own block is the only confirmation: no watcher is started.
			context.transactionConfirmationBlocks = 1;
			const event = new Web3PromiEvent<TransactionReceipt, SendTransactionEvents<DataFormat>>(
				() => undefined,
			);
			const confirmations = jest.fn();
			event.on('confirmation', confirmations);
			watchTransactionForConfirmations(
				context,
				event,
				receipt as TransactionReceipt,
				goQrlReceipt.transactionHash,
				fmt,
			);
			return confirmations;
		};

		it('confirms a go-qrl receipt with its 64-byte block hash', () => {
			const confirmations = watch(goQrlReceipt);
			expect(confirmations).toHaveBeenCalledTimes(1);
			expect(confirmations.mock.calls[0][0]).toMatchObject({
				confirmations: BigInt(1),
				latestBlockHash: goQrlReceipt.blockHash,
				receipt: { blockHash: goQrlReceipt.blockHash },
			});
		});

		it('refuses a receipt whose block hash is 32 bytes', () => {
			expect(() => watch({ ...goQrlReceipt, blockHash: HASH_32 })).toThrow(
				'a receipt with a 64-byte block hash and an unsigned block number',
			);
		});
	});
});
