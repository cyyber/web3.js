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
import { transactionInfoSchema } from '@theqrl/web3-qrl';
import { Bytes, DEFAULT_RETURN_FORMAT, TransactionInfo } from '@theqrl/web3-types';
import { bytesToUint8Array, format as formatter, hexToBytes } from '@theqrl/web3-utils';

import Web3 from '../../../src';
import { getSystemE2ETestProvider, getE2EFixture } from '../e2e_utils';
import {
	closeOpenConnection,
	getSystemTestBackend,
} from '../../shared_fixtures/system_tests_utils';
import { toAllVariants } from '../../shared_fixtures/utils';

describe(`${getSystemTestBackend()} tests - getTransaction`, () => {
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
	)('getTransaction', async ({ hash }) => {
		const result = await web3.qrl.getTransaction(hash);

		expect(result).toEqual(
			formatter(
				transactionInfoSchema,
				fixture.transaction as unknown as TransactionInfo,
				DEFAULT_RETURN_FORMAT,
			),
		);
		// A transaction hash is a Keccak-512 hash; the key and signature are ML-DSA-87.
		expect(hexToBytes(result.hash as string)).toHaveLength(64);
		expect(hexToBytes(result.publicKey as string)).toHaveLength(2592);
		expect(hexToBytes(result.signature as string)).toHaveLength(4627);
	});
});
