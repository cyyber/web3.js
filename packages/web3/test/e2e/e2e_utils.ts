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

/**
 * @NOTE This Util method is kept seperate from shared system_test_utils.ts file because
 * of it's import of .secrets.json. For this method to exist in shared system_test_utils.ts
 * file, the import path would be ../.secrets.json which doesn't resolve when the file is
 * copied over to each package's test directory. Because web3 package is the only package
 * running these E2E tests that use Testnet and Mainnet, this util exists here for now.
 */

import { existsSync, readFileSync } from 'fs';
import path from 'path';
import { BlockNumberOrTag } from '@theqrl/web3-types';
import type Web3 from '../../src';
import { getSystemTestBackend } from '../shared_fixtures/system_tests_utils';
import testnetFixture from './fixtures/testnet.json';

export type E2EFixture = typeof testnetFixture;

/**
 * The data the tests compare against. It is captured from the network by
 * `scripts/capture_e2e_fixture.js` and holds only what never changes: a block, its
 * transactions, a receipt with its logs and the code of a deployed token contract.
 *
 * Suites that compare against it live in `test/e2e/<backend>/`, which only the run for
 * that backend collects, so a backend without a fixture still runs the suites in
 * `test/e2e/` itself.
 */
export const getE2EFixture = (): E2EFixture => {
	if (getSystemTestBackend() === 'testnet') {
		return testnetFixture;
	}

	throw new Error(
		`There is no E2E fixture for the "${getSystemTestBackend()}" backend. Capture one with scripts/capture_e2e_fixture.js and return it here.`,
	);
};

type NetworkSecrets = {
	HTTP: string;
	WS: string;
	ACCOUNT: {
		address: string;
		seed: string;
	};
	DEPLOYED_TEST_CONTRACT_ADDRESS: string;
	ALLOWED_SEND_TRANSACTION: boolean;
};

type Secrets = {
	TESTNET: NetworkSecrets;
	MAINNET: NetworkSecrets;
};

const emptyNetworkSecrets: NetworkSecrets = {
	HTTP: '',
	WS: '',
	ACCOUNT: {
		address: '',
		seed: '',
	},
	DEPLOYED_TEST_CONTRACT_ADDRESS: '',
	ALLOWED_SEND_TRANSACTION: false,
};

const loadSecrets = (): Secrets => {
	const secretsPath = path.resolve(__dirname, '../../../../.secrets.json');
	if (!existsSync(secretsPath)) {
		return {
			TESTNET: emptyNetworkSecrets,
			MAINNET: emptyNetworkSecrets,
		};
	}

	return JSON.parse(readFileSync(secretsPath, 'utf8')) as Secrets;
};

const secrets = loadSecrets();

export const getSystemE2ETestProvider = (): string => {
	if (process.env.WEB3_SYSTEM_TEST_MODE === 'http') {
		return getSystemTestBackend() === 'testnet'
			? (process.env.QRL_TESTNET_HTTP ??
					(secrets.TESTNET.HTTP || testnetFixture.network.http))
			: (process.env.QRL_MAINNET_HTTP ?? secrets.MAINNET.HTTP);
	}
	return getSystemTestBackend() === 'testnet'
		? (process.env.QRL_TESTNET_WS ?? secrets.TESTNET.WS)
		: (process.env.QRL_MAINNET_WS ?? secrets.MAINNET.WS);
};

export const getE2ETestAccountAddress = (): string => {
	if (process.env.TEST_ACCOUNT_ADDRESS !== undefined) {
		return process.env.TEST_ACCOUNT_ADDRESS;
	} else if (getSystemTestBackend() === 'testnet' || getSystemTestBackend() === 'mainnet') {
		return (
			secrets[getSystemTestBackend().toUpperCase() as 'TESTNET' | 'MAINNET'].ACCOUNT
				.address || getE2EFixture().account
		);
	}

	throw new Error('Unable to get test account address');
};

export const getE2ETestContractAddress = (): string =>
	secrets[getSystemTestBackend().toUpperCase() as 'TESTNET' | 'MAINNET']
		.DEPLOYED_TEST_CONTRACT_ADDRESS || getE2EFixture().contract.address;

export const getAllowedSendTransaction = (): boolean => {
	if (process.env.ALLOWED_SEND_TRANSACTION !== undefined) {
		// https://github.com/actions/runner/issues/1483
		if (process.env.ALLOWED_SEND_TRANSACTION === 'false') {
			return false;
		}

		return Boolean(process.env.ALLOWED_SEND_TRANSACTION);
	} else if (getSystemTestBackend() === 'testnet' || getSystemTestBackend() === 'mainnet') {
		return secrets[getSystemTestBackend().toUpperCase() as 'TESTNET' | 'MAINNET']
			.ALLOWED_SEND_TRANSACTION;
	}

	return false;
};

export const getE2ETestAccountSeed = (): string => {
	if (process.env.TEST_ACCOUNT_PRIVATE_KEY !== undefined) {
		return process.env.TEST_ACCOUNT_PRIVATE_KEY;
	} else if (getSystemTestBackend() === 'testnet' || getSystemTestBackend() === 'mainnet') {
		return secrets[getSystemTestBackend().toUpperCase() as 'TESTNET' | 'MAINNET'].ACCOUNT.seed;
	}

	throw new Error('Unable to get test account private key');
};

export type StateBlock =
	'earliest' | 'latest' | 'pending' | 'safe' | 'finalized' | 'blockHash' | 'blockNumber';

export type RecentBlock = { blockNumber: bigint; blockHash: string };

/**
 * A block a few blocks behind the head, for the tests that read state by block number and
 * by block hash. It is resolved at run time because a node that is not an archive node keeps
 * the state of its most recent blocks only (go-qrl: 128, `core.TriesInMemory`).
 */
export const getRecentBlock = async (web3: Web3): Promise<RecentBlock> => {
	const head = await web3.qrl.getBlockNumber();
	const block = await web3.qrl.getBlock(head - BigInt(2));

	return { blockNumber: BigInt(block.number), blockHash: block.hash as string };
};

export const resolveStateBlock = (block: StateBlock, recentBlock: RecentBlock): BlockNumberOrTag =>
	block === 'blockHash' || block === 'blockNumber' ? recentBlock[block] : block;

/**
 * Whether every node must be able to serve state at this block. `earliest`, `safe` and
 * `finalized` are not in that set: an epoch is 128 slots, so the safe and the finalized block
 * are at least as far behind the head as the 128 states a full node keeps.
 */
export const isRecentState = (block: StateBlock): boolean =>
	block === 'latest' || block === 'pending' || block === 'blockHash' || block === 'blockNumber';

/**
 * Runs a query that reads state. If the node has pruned that state ("missing trie node") and
 * the state is not `required`, the result is `undefined` and the test has nothing to check.
 * Any other failure, and pruned state that is required, is rethrown.
 */
export const queryState = async <T>(
	query: () => Promise<T>,
	required: boolean,
): Promise<T | undefined> => {
	try {
		return await query();
	} catch (error) {
		if (!required && (error as Error).message.includes('missing trie node')) {
			return undefined;
		}
		throw error;
	}
};
