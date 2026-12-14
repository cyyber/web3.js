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

import Web3 from '../../src';
import {
	getSystemE2ETestProvider,
	getE2ETestAccountAddress,
	getRecentBlock,
	isRecentState,
	queryState,
	RecentBlock,
	resolveStateBlock,
	StateBlock,
} from './e2e_utils';
import { closeOpenConnection, getSystemTestBackend } from '../shared_fixtures/system_tests_utils';
import { toAllVariants } from '../shared_fixtures/utils';

describe(`${getSystemTestBackend()} tests - getTransactionCount`, () => {
	const provider = getSystemE2ETestProvider();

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
			block: StateBlock;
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
		}),
	)('getTransactionCount', async ({ block }) => {
		const result = await queryState(
			async () =>
				web3.qrl.getTransactionCount(
					getE2ETestAccountAddress(),
					resolveStateBlock(block, recentBlock),
				),
			isRecentState(block),
		);
		if (result === undefined) {
			return;
		}

		expect(typeof result).toBe('bigint');

		if (block === 'blockHash') {
			expect(result).toBe(
				await web3.qrl.getTransactionCount(
					getE2ETestAccountAddress(),
					recentBlock.blockNumber,
				),
			);
		}
	});
});
