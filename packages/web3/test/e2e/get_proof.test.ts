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
import Web3, { AccountObject } from '../../src';
import {
	getSystemE2ETestProvider,
	getRecentBlock,
	isRecentState,
	queryState,
	RecentBlock,
	resolveStateBlock,
	StateBlock,
} from './e2e_utils';
import { closeOpenConnection, getSystemTestBackend } from '../shared_fixtures/system_tests_utils';
import { toAllVariants } from '../shared_fixtures/utils';

describe(`${getSystemTestBackend()} tests - getProof`, () => {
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
	)('getProof', async ({ block }) => {
		const result = await queryState(
			async () =>
				web3.qrl.getProof(
					'Q00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000',
					[],
					resolveStateBlock(block, recentBlock),
				),
			// A proof needs the trie nodes of a block that is in the database, which the
			// pending block is not.
			isRecentState(block) && block !== 'pending',
		);
		if (result === undefined) {
			return;
		}

		expect(result).toMatchObject<AccountObject>({
			accountProof: expect.any(Array<string>),
			balance: expect.any(BigInt),
			// Keccak-512 hashes: 64 bytes.
			codeHash: expect.stringMatching(/^0x[0-9a-f]{128}$/),
			nonce: expect.any(BigInt),
			storageHash: expect.stringMatching(/^0x[0-9a-f]{128}$/),
			storageProof: [],
		});
		expect(result.accountProof.length).toBeGreaterThan(0);
	});
});
