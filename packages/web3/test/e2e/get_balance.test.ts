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

import { isBigInt, isHexStrict, isString } from '@theqrl/web3-validator';

import Web3, { FMT_BYTES, FMT_NUMBER } from '../../src';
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

describe(`${getSystemTestBackend()} tests - getBalance`, () => {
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
			format: string;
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
			format: [FMT_NUMBER.BIGINT, FMT_NUMBER.HEX, FMT_NUMBER.STR],
		}),
	)('getBalance', async ({ block, format }) => {
		const returnFormat = { number: format as FMT_NUMBER, bytes: FMT_BYTES.HEX };
		const result = await queryState(
			async () =>
				web3.qrl.getBalance(
					getE2ETestAccountAddress(),
					resolveStateBlock(block, recentBlock),
					returnFormat,
				),
			isRecentState(block),
		);
		if (result === undefined) {
			return;
		}

		switch (format) {
			case 'NUMBER_HEX':
				expect(isHexStrict(result)).toBeTruthy();
				break;
			case 'NUMBER_STR':
				expect(isString(result)).toBeTruthy();
				break;
			case 'NUMBER_BIGINT':
				expect(isBigInt(result)).toBeTruthy();
				break;
			default:
				throw new Error('Unhandled format');
		}

		if (block === 'blockHash') {
			// The same block, named by its hash and by its number, has one balance.
			expect(result).toBe(
				await web3.qrl.getBalance(
					getE2ETestAccountAddress(),
					recentBlock.blockNumber,
					returnFormat,
				),
			);
		}
	});
});
