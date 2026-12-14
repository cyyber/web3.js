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

import { isBigInt, isHexStrict, isNumber, isString } from '@theqrl/web3-validator';
import { toHex } from '@theqrl/web3-utils';

import Web3, { FMT_BYTES, FMT_NUMBER } from '../../../src';
import { getSystemE2ETestProvider, getE2EFixture } from '../e2e_utils';
import {
	closeOpenConnection,
	getSystemTestBackend,
} from '../../shared_fixtures/system_tests_utils';
import { toAllVariants } from '../../shared_fixtures/utils';

const numberInFormat = (value: number, format: string) => {
	switch (format) {
		case 'NUMBER_NUMBER':
			return value;
		case 'NUMBER_HEX':
			return toHex(value);
		case 'NUMBER_STR':
			return `${value}`;
		case 'NUMBER_BIGINT':
			return BigInt(value);
		default:
			throw new Error('Unhandled format');
	}
};

const expectNumberInFormat = (result: string | number | bigint, format: string) => {
	switch (format) {
		case 'NUMBER_NUMBER':
			expect(isNumber(result as number)).toBeTruthy();
			break;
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
};

describe(`${getSystemTestBackend()} tests - getBlockTransactionCount`, () => {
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
			format: Object.values(FMT_NUMBER),
		}),
	)('getBlockTransactionCount', async ({ block, format }) => {
		const result = await web3.qrl.getBlockTransactionCount(blockData[block], {
			number: format as FMT_NUMBER,
			bytes: FMT_BYTES.HEX,
		});

		if (block === 'blockHash' || block === 'blockNumber') {
			expect(result).toBe(numberInFormat(fixture.block.transactionCount, format));
		} else {
			expectNumberInFormat(result, format);
		}
	});
});
