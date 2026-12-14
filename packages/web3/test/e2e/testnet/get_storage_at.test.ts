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

import Web3, { Numbers } from '../../../src';
import {
	getSystemE2ETestProvider,
	getE2EFixture,
	getRecentBlock,
	isRecentState,
	queryState,
	RecentBlock,
	resolveStateBlock,
	StateBlock,
} from '../e2e_utils';
import {
	closeOpenConnection,
	getSystemTestBackend,
} from '../../shared_fixtures/system_tests_utils';
import { toAllVariants } from '../../shared_fixtures/utils';

describe(`${getSystemTestBackend()} tests - getStorageAt`, () => {
	const provider = getSystemE2ETestProvider();
	// Slot 2 of an SQRCTF1 token is `_totalSupply`. The token of the fixture was deployed with a
	// supply of 1000 and cannot mint. A storage value is one 64-byte word.
	const expectedTotalSupply = `0x${'3e8'.padStart(128, '0')}`;

	let web3: Web3;
	let recentBlock: RecentBlock;

	beforeAll(async () => {
		web3 = new Web3(provider);
		recentBlock = await getRecentBlock(web3);
	});

	afterAll(async () => {
		await closeOpenConnection(web3);
	});

	it.each(
		toAllVariants<{
			storageSlot: Numbers;
			block: StateBlock;
		}>({
			storageSlot: ['0x2', '2', 2, BigInt(2)],
			block: [
				'earliest',
				'latest',
				'pending',
				'safe',
				'finalized',
				'blockHash',
				'blockNumber',
			],
		}),
	)('getStorageAt', async ({ storageSlot, block }) => {
		const result = await queryState(
			async () =>
				web3.qrl.getStorageAt(
					getE2EFixture().contract.address,
					storageSlot,
					resolveStateBlock(block, recentBlock),
				),
			isRecentState(block),
		);
		if (result === undefined) {
			return;
		}

		if (block === 'earliest') {
			// The contract did not exist at genesis.
			expect(result).toBe(`0x${'0'.repeat(128)}`);
		} else if (isRecentState(block)) {
			expect(result).toBe(expectedTotalSupply);
		} else {
			expect(result).toMatch(/^0x[0-9a-f]{128}$/);
		}
	});
});
