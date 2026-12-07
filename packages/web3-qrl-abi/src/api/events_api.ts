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

import { keccak512 } from '@theqrl/web3-utils';
import { AbiError } from '@theqrl/web3-errors';
import { AbiEventFragment } from '@theqrl/web3-types';
import {
	canonicalizeSignature,
	jsonInterfaceMethodToString,
	isAbiEventFragment,
} from '../utils.js';

/**
 * Encodes the event name to its log topic: the Keccak-512 hash of the canonical event signature
 * (name and input types). All 64 bytes of the hash are the topic, so it fills a QRVM log topic
 * (go-qrl's `common.LogTopicLength`) exactly. That is the `topics[0]` Hyperion emits for the
 * event and the form go-qrl's `ParseLogTopic` accepts in a `qrl_getLogs` / `logs` filter. A
 * contract compiled by a Hyperion version that derived the topic with Keccak-256 (0.3.1 and
 * earlier) logs another one: the Keccak-256 hash followed by 32 zero bytes.
 * @param functionName - The event name to encode, or the {@link AbiEventFragment} object of the event. If string, it has to be in the form of `eventName(param1Type,param2Type,...)`. eg: myEvent(uint256,bytes32).
 * @returns - The 64-byte log topic of the event as a hex string.
 *
 * @example
 * ```ts
 * const event = web3.qrl.abi.encodeEventSignature({
 *   name: "myEvent",
 *   type: "event",
 *   inputs: [
 *     {
 *       type: "uint256",
 *       name: "myNumber",
 *     },
 *     {
 *       type: "bytes32",
 *       name: "myBytes",
 *     },
 *   ],
 * });
 * console.log(event);
 * > 0x8694f410cd7fa54d44d47ce34323b91538c82eac2053b5f31e287496be7eed6b41bbcf67eedaf2500dd5b5695cc52f44c80b8856bad43af493e2fc89dbd08357
 *
 *  const event = web3.qrl.abi.encodeEventSignature({
 *   inputs: [
 *     {
 *       indexed: true,
 *       name: "from",
 *       type: "address",
 *     },
 *     {
 *       indexed: true,
 *       name: "to",
 *       type: "address",
 *     },
 *     {
 *       indexed: false,
 *       name: "value",
 *       type: "uint256",
 *     },
 *   ],
 *   name: "Transfer",
 *   type: "event",
 * });
 * console.log(event);
 * > 0x766f17d7f3585df8241b0d988a1e5492239287630b228ad28614ce01de12edef63548eb62ed02d641c68a3a9b53298b3c98bd6e8882544d1c8c90f73955e11f3
 * ```
 */
export const encodeEventSignature = (functionName: string | AbiEventFragment): string => {
	if (typeof functionName !== 'string' && !isAbiEventFragment(functionName)) {
		throw new AbiError('Invalid parameter value in encodeEventSignature');
	}

	let name: string;

	if (typeof functionName === 'string') {
		name = canonicalizeSignature(functionName);
	} else {
		name = jsonInterfaceMethodToString(functionName);
	}

	return keccak512(name);
};
