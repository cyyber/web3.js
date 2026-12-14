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
/* eslint-disable jest/no-conditional-expect */

import { transactionInfoSchema } from '@theqrl/web3-qrl';
import { DEFAULT_RETURN_FORMAT, Numbers, TransactionInfo } from '@theqrl/web3-types';
import { format as formatter } from '@theqrl/web3-utils';

import Web3 from '../../../src';
import { getSystemE2ETestProvider, getE2EFixture } from '../e2e_utils';
import {
	closeOpenConnection,
	getSystemTestBackend,
} from '../../shared_fixtures/system_tests_utils';
import { toAllVariants } from '../../shared_fixtures/utils';

describe(`${getSystemTestBackend()} tests - getTransactionFromBlock`, () => {
	const provider = getSystemE2ETestProvider();
	const fixture = getE2EFixture();
	const blockData = {
		earliest: 'earliest',
		latest: 'latest',
		pending: 'pending',
		finalized: 'finalized',
		safe: 'safe',
		blockNumber: fixture.block.number,
		blockHash: fixture.block.hash,
	} as const;

	let web3: Web3;

	beforeAll(() => {
		web3 = new Web3(provider);
	});

	afterAll(async () => {
		await closeOpenConnection(web3);
	});

	it.each(
		toAllVariants<{
			block: keyof typeof blockData;
			transactionIndex: Numbers;
		}>({
			block: [
				'earliest',
				'latest',
				'pending',
				'safe',
				'finalized',
				'blockHash',
				'blockNumber',
			],
			transactionIndex: ['0x1', '1', 1, BigInt(1)],
		}),
	)('getTransactionFromBlock', async ({ block, transactionIndex }) => {
		const result = await web3.qrl.getTransactionFromBlock(blockData[block], transactionIndex);

		if (block === 'earliest') {
			// The genesis block has no transactions.
			expect(result).toBeNull();
		} else if (block === 'blockHash' || block === 'blockNumber') {
			const captured = formatter(
				transactionInfoSchema,
				fixture.block.hydrated.transactions[1] as unknown as TransactionInfo,
				DEFAULT_RETURN_FORMAT,
			);
			// A transaction fetched on its own also carries its input as `data`.
			expect(result).toEqual({ ...captured, data: captured.input });
		} else if (result) {
			// Most blocks of a quiet network have no second transaction, and the answer is null.
			expect(result).toMatchObject({
				hash: expect.any(String),
				nonce: expect.any(BigInt),
				transactionIndex: BigInt(1),
				from: expect.any(String),
				maxFeePerGas: expect.any(BigInt),
				maxPriorityFeePerGas: expect.any(BigInt),
				gas: expect.any(BigInt),
				input: expect.any(String),
				type: expect.any(BigInt),
				descriptor: expect.any(String),
				signature: expect.any(String),
				publicKey: expect.any(String),
			});
		}
	});
});
