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
import { logSchema } from '@theqrl/web3-qrl';
import { Log } from '@theqrl/web3-types';
import { format as formatter } from '@theqrl/web3-utils';

import Web3, { FMT_BYTES, FMT_NUMBER } from '../../src';
import { closeOpenConnection, getSystemTestBackend } from '../shared_fixtures/system_tests_utils';
import { toAllVariants } from '../shared_fixtures/utils';
import { getSystemE2ETestProvider, getE2ETestContractAddress, getE2EFixture } from './e2e_utils';

describe(`${getSystemTestBackend()} tests - getPastLogs`, () => {
	const provider = getSystemE2ETestProvider();
	const [expectedLog] = getE2EFixture().logs;

	let web3: Web3;

	beforeAll(() => {
		web3 = new Web3(provider);
	});

	afterAll(async () => {
		await closeOpenConnection(web3);
	});

	it.each(
		toAllVariants<{
			byteFormat: string;
			numberFormat: string;
		}>({
			byteFormat: Object.values(FMT_BYTES),
			numberFormat: Object.values(FMT_NUMBER),
		}),
	)('should getPastLogs for deployed contract', async ({ byteFormat, numberFormat }) => {
		const returnFormat = {
			number: numberFormat as FMT_NUMBER,
			bytes: byteFormat as FMT_BYTES,
		};
		const result = await web3.qrl.getPastLogs(
			{
				fromBlock: expectedLog.blockNumber,
				toBlock: expectedLog.blockNumber,
				address: getE2ETestContractAddress(),
			},
			returnFormat,
		);

		expect(result).toEqual([formatter(logSchema, expectedLog as unknown as Log, returnFormat)]);
	});
});
