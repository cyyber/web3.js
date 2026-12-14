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

import { validator } from '@theqrl/web3-validator';
import { blockSchema } from '@theqrl/web3-qrl';
import { Block, Transaction } from '@theqrl/web3-types';
import { format as formatter } from '@theqrl/web3-utils';

import Web3, { FMT_BYTES, FMT_NUMBER } from '../../../src';
import { getSystemE2ETestProvider, getE2EFixture } from '../e2e_utils';
import {
	closeOpenConnection,
	getSystemTestBackend,
} from '../../shared_fixtures/system_tests_utils';
import { toAllVariants } from '../../shared_fixtures/utils';

describe(`${getSystemTestBackend()} tests - getBlock`, () => {
	const provider = getSystemE2ETestProvider();
	const fixture = getE2EFixture();
	const blockData = {
		earliest: 'earliest',
		latest: 'latest',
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
			hydrated: boolean;
			format: string;
		}>({
			block: ['earliest', 'latest', 'safe', 'finalized', 'blockHash', 'blockNumber'],
			hydrated: [true, false],
			format: Object.values(FMT_NUMBER),
		}),
	)('getBlock', async ({ hydrated, block, format }) => {
		const returnFormat = { number: format as FMT_NUMBER, bytes: FMT_BYTES.HEX };
		const pinned = block === 'blockHash' || block === 'blockNumber';
		const getBlock = async () => web3.qrl.getBlock(blockData[block], hydrated, returnFormat);
		// A transfer of one quanta is 10**18 planck, which a JavaScript number cannot hold
		// exactly, so the library refuses to convert a hydrated block that carries one.
		const unsafeNumber = 'cannot be represented as a JavaScript number';

		if (pinned && hydrated && format === FMT_NUMBER.NUMBER) {
			// Both transactions of the captured block move one quanta.
			await expect(getBlock()).rejects.toThrow(unsafeNumber);
			return;
		}

		const result = await getBlock().catch((error: Error) => {
			// Any live block may carry such a transfer too.
			if (hydrated && format === FMT_NUMBER.NUMBER && error.message.includes(unsafeNumber)) {
				return undefined;
			}
			throw error;
		});
		if (result === undefined) {
			return;
		}

		if (pinned) {
			const captured = (hydrated
				? fixture.block.hydrated
				: fixture.block.data) as unknown as Block;
			expect(result).toEqual(formatter(blockSchema, captured, returnFormat));
		} else {
			expect(validator.validateJSONSchema(blockSchema, result)).toBeUndefined();

			if (hydrated && result.transactions?.length > 0) {
				expect(result.transactions).toBeInstanceOf(Array<Transaction>);
			}
		}
	});
});
