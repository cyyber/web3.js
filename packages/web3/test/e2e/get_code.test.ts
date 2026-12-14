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

import { hexToBytes } from '@theqrl/web3-utils';

import Web3, { FMT_BYTES, FMT_NUMBER } from '../../src';
import { closeOpenConnection, getSystemTestBackend } from '../shared_fixtures/system_tests_utils';
import { toAllVariants } from '../shared_fixtures/utils';
import {
	getSystemE2ETestProvider,
	getE2ETestContractAddress,
	getE2EFixture,
	getRecentBlock,
	isRecentState,
	queryState,
	RecentBlock,
	resolveStateBlock,
	StateBlock,
} from './e2e_utils';

describe(`${getSystemTestBackend()} tests - getCode`, () => {
	const provider = getSystemE2ETestProvider();
	const expectedCode = getE2EFixture().contract.code;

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
			block: ['latest', 'pending', 'safe', 'finalized', 'blockHash', 'blockNumber'],
			format: Object.values(FMT_BYTES),
		}),
	)('should getCode for deployed contract', async ({ block, format }) => {
		const result = await queryState(
			async () =>
				web3.qrl.getCode(
					getE2ETestContractAddress(),
					resolveStateBlock(block, recentBlock),
					{
						number: FMT_NUMBER.HEX,
						bytes: format as FMT_BYTES,
					},
				),
			isRecentState(block),
		);
		if (result === undefined) {
			return;
		}

		switch (format) {
			case 'BYTES_HEX':
				expect(result).toBe(expectedCode);
				break;
			case 'BYTES_UINT8ARRAY':
				expect(result).toStrictEqual(new Uint8Array(hexToBytes(expectedCode)));
				break;
			default:
				throw new Error('Unhandled format');
		}
	});
});
