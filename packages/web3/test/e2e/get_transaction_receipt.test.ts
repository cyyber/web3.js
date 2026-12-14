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
import { transactionReceiptSchema } from '@theqrl/web3-qrl';
import { Bytes, DEFAULT_RETURN_FORMAT, TransactionReceipt } from '@theqrl/web3-types';
import { bytesToUint8Array, format as formatter, hexToBytes } from '@theqrl/web3-utils';

import Web3 from '../../src';
import { getSystemE2ETestProvider, getE2ETestContractAddress, getE2EFixture } from './e2e_utils';
import { closeOpenConnection, getSystemTestBackend } from '../shared_fixtures/system_tests_utils';
import { toAllVariants } from '../shared_fixtures/utils';

describe(`${getSystemTestBackend()} tests - getTransactionReceipt`, () => {
	const provider = getSystemE2ETestProvider();
	const fixture = getE2EFixture();
	const transactionHash = fixture.transaction.hash;

	let web3: Web3;

	beforeAll(() => {
		web3 = new Web3(provider);
	});

	afterAll(async () => {
		await closeOpenConnection(web3);
	});

	it.each(
		toAllVariants<{
			hash: Bytes;
		}>({
			hash: [
				transactionHash,
				bytesToUint8Array(hexToBytes(transactionHash)),
				new Uint8Array(hexToBytes(transactionHash)),
			],
		}),
	)('getTransactionReceipt', async ({ hash }) => {
		const result = await web3.qrl.getTransactionReceipt(hash);

		expect(result).toEqual(
			formatter(
				transactionReceiptSchema,
				fixture.receipt as unknown as TransactionReceipt,
				DEFAULT_RETURN_FORMAT,
			),
		);
		expect(result.status).toBe(BigInt(1));
		expect(result.logs).toHaveLength(1);
		expect(result.logs[0].address).toBe(getE2ETestContractAddress());
		// An event topic is a full Keccak-512 hash.
		expect(result.logs[0].topics?.[0]).toBe(
			web3.qrl.abi.encodeEventSignature('Transfer(address,address,uint256)'),
		);
		expect(hexToBytes(result.logs[0].topics?.[0] as string)).toHaveLength(64);
	});
});
