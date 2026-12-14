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

import { Transaction } from '@theqrl/web3-types';
import { toHex } from '@theqrl/web3-utils';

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
import { SQRCTF1TokenAbi, SQRCTF1TokenBytecode } from '../shared_fixtures/build/SQRCTF1Token';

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

describe(`${getSystemTestBackend()} tests - estimateGas`, () => {
	const provider = getSystemE2ETestProvider();
	const expectedSimpleQRLTransactionGas = 21000;
	// The floor of a contract creation: 21000 for the transaction and 32000 for the creation.
	const contractCreationIntrinsicGas = 53000;

	let web3: Web3;
	let recentBlock: RecentBlock;

	beforeAll(async () => {
		web3 = new Web3(provider);
		recentBlock = await getRecentBlock(web3);
	});

	afterAll(async () => {
		await closeOpenConnection(web3);
	});

	const transactions = (): Record<'transfer' | 'deployment', Transaction> => ({
		transfer: {
			from: getE2ETestAccountAddress(),
			to: 'Q00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000',
			value: '0x1',
		},
		deployment: {
			from: getE2ETestAccountAddress(),
			data: new web3.qrl.Contract(SQRCTF1TokenAbi)
				.deploy({ data: SQRCTF1TokenBytecode, arguments: [BigInt(1000)] })
				.encodeABI(),
		},
	});

	it.each(
		toAllVariants<{
			transaction: 'transfer' | 'deployment';
			block: StateBlock;
			format: string;
		}>({
			transaction: ['transfer', 'deployment'],
			block: ['latest', 'pending', 'safe', 'finalized', 'blockHash', 'blockNumber'],
			format: Object.values(FMT_NUMBER),
		}),
	)('estimateGas', async ({ transaction, block, format }) => {
		const result = await queryState(
			async () =>
				web3.qrl.estimateGas(
					transactions()[transaction],
					resolveStateBlock(block, recentBlock),
					{
						number: format as FMT_NUMBER,
						bytes: FMT_BYTES.HEX,
					},
				),
			isRecentState(block),
		);
		if (result === undefined) {
			return;
		}

		if (transaction === 'transfer') {
			expect(result).toBe(numberInFormat(expectedSimpleQRLTransactionGas, format));
		} else {
			// The exact figure follows the compiled fixture, so only its floor is fixed.
			expect(Number(BigInt(result))).toBeGreaterThan(contractCreationIntrinsicGas);
		}
	});
});
