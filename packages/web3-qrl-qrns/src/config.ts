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

//
/**
 * An object holding the interface Ids of the QRNS resolver contracts. Please see [how to write a resolver](https://docs.ens.domains/contract-developer-guide/writing-a-resolver).
 *
 * `addr` is `addr(bytes32)` (the QRL address of a name), `multicoinAddr` is
 * `addr(bytes32,uint256)` (the address bytes of a name for any coin type).
 *
 * Each resolver interface declares one function, so its id (`type(I).interfaceId` in
 * Hyperion) is the selector of that function: the first 4 bytes of the Keccak-512 hash of
 * `addr(bytes32)`, `addr(bytes32,uint256)`, `name(bytes32)`, `ABI(bytes32,uint256)`,
 * `pubkey(bytes32)`, `text(bytes32,string)` and `contenthash(bytes32)`. A resolver compiled
 * by a Hyperion version that derived selectors with Keccak-256 (0.3.1 and earlier) reports
 * other ids and is not recognized.
 */
export const interfaceIds: { [T: string]: string } = {
	addr: '0x7714d97b',
	multicoinAddr: '0x1295d416',
	name: '0x0119ae68',
	abi: '0x880797b4',
	pubkey: '0xc5e91046',
	text: '0xf457c9ba',
	contenthash: '0x10cb9795',
};

/**
 * An object holding the functions that are supported by the QRNS resolver contracts/interfaces.
 */
export const methodsInInterface: { [T: string]: string } = {
	setAddr: 'addr',
	addr: 'addr',
	multicoinAddr: 'multicoinAddr',
	pubkey: 'pubkey',
	setContenthash: 'contenthash',
	contenthash: 'contenthash',
	text: 'text',
	name: 'name',
};

/** The all-zero QRL address: an unset QRNS record (`addr`, `resolver`, `owner`) reads as this. */
export const QRL_ZERO_ADDRESS = `Q${'0'.repeat(128)}`;

/**
 * Verified QRNS registry deployments, keyed by network name.
 *
 * No deployment has been verified yet. The previous `main` entry was a test fixture,
 * not a deployed registry. Configure `QRNS.registryAddress` (or the constructor's first
 * argument) explicitly until a deployment address and its source can be recorded here.
 */
// TODO(https://github.com/cyyber/web3.js/issues/103)
export const registryAddresses: { [T: string]: string | undefined } = {};

export const networkIds: { [T: string]: string } = {
	'0x1': 'main',
};
