#!/usr/bin/env node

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

/*
 * Captures the data the read-only E2E tests of packages/web3 compare against
 * (packages/web3/test/e2e/fixtures/testnet.json) from a public QRL node.
 *
 * Only data that never changes is captured: a block, its transactions, a receipt and its
 * logs, and the code of a deployed token contract. Balances and other state at a past
 * block are not, because a node that is not an archive node cannot serve them.
 *
 * Usage (after `pnpm run build`):
 *   node scripts/capture_e2e_fixture.js --rpc <url> --name <network name> --account <address>
 *     --block <number of a block with at least two transactions>
 *     --transaction <hash of a token transfer to the contract> [--out <file>]
 */

const { resolve } = require('path');
const { writeFileSync } = require('fs');
const { Web3, FMT_BYTES, FMT_NUMBER } = require('../packages/web3');

const HEX = { number: FMT_NUMBER.HEX, bytes: FMT_BYTES.HEX };

const parseArguments = argv => {
	const options = {};
	for (let i = 0; i < argv.length; i += 2) {
		if (!argv[i].startsWith('--') || argv[i + 1] === undefined) {
			throw new Error(`Unexpected argument: ${argv[i]}`);
		}
		options[argv[i].slice(2)] = argv[i + 1];
	}
	for (const required of ['rpc', 'name', 'account', 'block', 'transaction']) {
		if (!options[required]) {
			throw new Error(`Missing --${required}`);
		}
	}
	return options;
};

const capture = async options => {
	const web3 = new Web3(options.rpc);
	const blockNumber = Number(options.block);

	const block = await web3.qrl.getBlock(blockNumber, false, HEX);
	const blockHydrated = await web3.qrl.getBlock(blockNumber, true, HEX);
	if (block.transactions.length < 2) {
		throw new Error(`Block ${blockNumber} has fewer than two transactions`);
	}

	const transaction = await web3.qrl.getTransaction(options.transaction, HEX);
	const receipt = await web3.qrl.getTransactionReceipt(options.transaction, HEX);
	if (!receipt.to || receipt.logs.length === 0) {
		throw new Error('The transaction must be a contract call that emitted a log');
	}
	const contractAddress = receipt.to;
	const logs = await web3.qrl.getPastLogs(
		{ fromBlock: receipt.blockNumber, toBlock: receipt.blockNumber, address: contractAddress },
		HEX,
	);

	return {
		network: {
			name: options.name,
			chainId: await web3.qrl.getChainId(HEX),
			clientVersion: await web3.qrl.getNodeInfo(),
			http: options.rpc,
		},
		account: options.account,
		block: {
			number: blockNumber,
			hash: block.hash,
			transactionCount: block.transactions.length,
			data: block,
			hydrated: blockHydrated,
		},
		contract: {
			address: contractAddress,
			code: await web3.qrl.getCode(contractAddress, 'latest', HEX),
		},
		transaction,
		receipt,
		logs,
	};
};

const main = async () => {
	const options = parseArguments(process.argv.slice(2));
	const out = resolve(
		options.out ?? resolve(__dirname, '../packages/web3/test/e2e/fixtures/testnet.json'),
	);
	const fixture = await capture(options);
	writeFileSync(out, `${JSON.stringify(fixture, undefined, '\t')}\n`);
	console.info(`Wrote ${out}`);
};

main().catch(error => {
	console.error(error.message);
	process.exitCode = 1;
});
