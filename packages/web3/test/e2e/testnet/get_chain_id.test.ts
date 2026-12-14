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

describe(`${getSystemTestBackend()} tests - getChainId`, () => {
	const provider = getSystemE2ETestProvider();
	const expectedChainId = Number(getE2EFixture().network.chainId);

	let web3: Web3;

	beforeAll(() => {
		web3 = new Web3(provider);
	});

	afterAll(async () => {
		await closeOpenConnection(web3);
	});

	it.each(
		toAllVariants<{
			format: string;
		}>({
			format: Object.values(FMT_NUMBER),
		}),
	)('getChainId', async ({ format }) => {
		const result = await web3.qrl.getChainId({
			number: format as FMT_NUMBER,
			bytes: FMT_BYTES.HEX,
		});

		expect(result).toBe(numberInFormat(expectedChainId, format));
	});
});
