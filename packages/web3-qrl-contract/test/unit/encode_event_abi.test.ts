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
import { AbiError } from '@theqrl/web3-errors';
import { encodeEventSignature } from '@theqrl/web3-qrl-abi';
import { AbiEventFragment, Filter } from '@theqrl/web3-types';
import { keccak512 } from '@theqrl/web3-utils';
import { ContractOptions, encodeEventABI } from '../../src';

const word = (value: number): string => value.toString(16).padStart(128, '0');

const contractOptions: ContractOptions = {
	address: 'Qcfec0cbee560cbd6ed89580204af71448f1fb8c577e60e9afc6e697019e2312cf3b24b98eb763627a1c38c96ecd7e7c20ba9774cb6c0a810b78e8ea529ccdc40',
} as ContractOptions;
const abiEventFragment: AbiEventFragment & { signature: string } = {
	anonymous: false,
	inputs: [
		{
			indexed: true,
			internalType: 'string',
			name: 'str',
			type: 'string',
		},
		{
			indexed: true,
			internalType: 'uint256',
			name: 'val',
			type: 'uint256',
		},
		{
			indexed: true,
			internalType: 'bool',
			name: 'flag',
			type: 'bool',
		},
	],
	name: 'MultiValueIndexedEventWithStringIndexed',
	type: 'event',
	signature: '0x43de9092c9083b283471720e3ca42f24644007932cba3bf2459e95abbb948523e51e88ea9fee8dd21f7a7d90c6bfcf7af68fc62dbad88ef11906cdb23313f377',
};

describe('encodeEventAbi', () => {
	it('should format fromBlock for filter', () => {
		const encodedEventFilter = encodeEventABI(contractOptions, abiEventFragment, {
			fromBlock: 10,
		});

		expect(encodedEventFilter).toMatchObject({
			fromBlock: '0xa',
			address: 'Qcfec0cbee560cbd6ed89580204af71448f1fb8c577e60e9afc6e697019e2312cf3b24b98eb763627a1c38c96ecd7e7c20ba9774cb6c0a810b78e8ea529ccdc40',
		});
	});

	it('should format toBlock for filter', () => {
		const encodedEventFilter = encodeEventABI(contractOptions, abiEventFragment, {
			toBlock: 10,
		});

		expect(encodedEventFilter).toMatchObject({
			toBlock: '0xa',
			address: 'Qcfec0cbee560cbd6ed89580204af71448f1fb8c577e60e9afc6e697019e2312cf3b24b98eb763627a1c38c96ecd7e7c20ba9774cb6c0a810b78e8ea529ccdc40',
		});
	});

	it('should set topics array for filter to given topics array', () => {
		const encodedEventFilter = encodeEventABI(contractOptions, abiEventFragment, {
			topics: [
				'0x5923273bba41116f255d22fb987186aae9b1c146d0cb64face9ecc7f99895db3a3f4be987564b975bd157cdd8a69485f7127662c483baf9c9bf4c6de546849d8',
			],
		});

		expect(encodedEventFilter).toMatchObject({
			topics: [
				'0x5923273bba41116f255d22fb987186aae9b1c146d0cb64face9ecc7f99895db3a3f4be987564b975bd157cdd8a69485f7127662c483baf9c9bf4c6de546849d8',
			],
			address: 'Qcfec0cbee560cbd6ed89580204af71448f1fb8c577e60e9afc6e697019e2312cf3b24b98eb763627a1c38c96ecd7e7c20ba9774cb6c0a810b78e8ea529ccdc40',
		});
	});

	it('should set filter to get all events for address starting at fromBlock', () => {
		const encodedEventFilter = encodeEventABI(
			contractOptions,
			{
				anonymous: false,
				name: 'ALLEVENTS',
				type: 'event',
				signature: '0x43de9092c9083b283471720e3ca42f24644007932cba3bf2459e95abbb948523e51e88ea9fee8dd21f7a7d90c6bfcf7af68fc62dbad88ef11906cdb23313f377',
			},
			{
				fromBlock: 1000,
			},
		);

		expect(encodedEventFilter).toMatchObject({
			fromBlock: '0x3e8',
			address: 'Qcfec0cbee560cbd6ed89580204af71448f1fb8c577e60e9afc6e697019e2312cf3b24b98eb763627a1c38c96ecd7e7c20ba9774cb6c0a810b78e8ea529ccdc40',
		});
	});

	it('should set the filter topics to the Keccak-512 hash of the provided filter value (L-71)', () => {
		const _abiEventFragment: AbiEventFragment & { signature: string } = {
			anonymous: false,
			inputs: [
				{
					indexed: true,
					internalType: 'uint256[]',
					name: 'vals',
					type: 'uint256[]',
				},
			],
			name: 'IndexedArrayEvent',
			type: 'event',
			signature: '0xab43badb03c839e358e1e9cfb5284a9ff319cdcf862276c747290f1ed2f0980df8e140acbe219a6744de4a0f16d4b87e6c9d344ecf2ed97761bef0ab9b791c3f',
		};

		const { topics } = encodeEventABI(contractOptions, _abiEventFragment, {
			filter: {
				vals: [1, 2, 3],
			},
		});

		// The array value is the value, not a list of alternatives: one topic, the Keccak-512 hash
		// of the three 64-byte words, which is the whole topic.
		expect(topics?.[1]).toBe(keccak512(`0x${word(1)}${word(2)}${word(3)}`));
	});

	it('should set the filter topics (L-71)', () => {
		const _abiEventFragment: AbiEventFragment & { signature: string } = {
			anonymous: false,
			inputs: [
				{
					indexed: true,
					internalType: 'uint256[]',
					name: 'vals',
					type: 'uint256[]',
				},
				{
					indexed: true,
					internalType: 'string[]',
					name: 'strs',
					type: 'string[]',
				},
				{
					indexed: true,
					internalType: 'bool[]',
					name: 'flags',
					type: 'bool[]',
				},
			],
			name: 'IndexedMultiValArrayEvent',
			type: 'event',
			signature: '0xc78110c53045f414ff6377e9e99699a7db31d1722832ec23c0d194211c405b298bdab89910290d1cfc5a3f23beeede1fdf01e848db59709c1503e05a46f9675a',
		};

		const { topics } = encodeEventABI(contractOptions, _abiEventFragment, {
			filter: {
				vals: [1, 2, 3],
				strs: ['ab', 'c'],
				flags: [true, false],
			},
		});

		expect(topics?.[1]).toBe(keccak512(`0x${word(1)}${word(2)}${word(3)}`));
		// `string` members of an indexed array are laid out in place: the raw bytes, right-padded
		// to a 64-byte word, no length word.
		expect(topics?.[2]).toBe(
			keccak512(`0x${'6162'.padEnd(128, '0')}${'63'.padEnd(128, '0')}`),
		);
		expect(topics?.[3]).toBe(keccak512(`0x${word(1)}${word(0)}`));
	});

	describe('indexed reference types against the Hyperion ground truth (L-71)', () => {
		// hyperion/test/libhyperion/semanticTests/events/event_indexed_string.hyp:
		// event E(string indexed r, uint[4] indexed t) emitted with r = bytes 0..89 and t = [4,5,6,7].
		const groundTruth: AbiEventFragment & { signature: string } = {
			anonymous: false,
			inputs: [
				{ indexed: true, internalType: 'string', name: 'r', type: 'string' },
				{ indexed: true, internalType: 'uint256[4]', name: 't', type: 'uint256[4]' },
			],
			name: 'E',
			type: 'event',
			signature: encodeEventSignature('E(string,uint256[4])'),
		};
		const r = String.fromCharCode(...Array.from({ length: 90 }, (_, i) => i));

		it('encodes the string and the fixed array topics of event_indexed_string.hyp', () => {
			const { topics } = encodeEventABI(contractOptions, groundTruth, {
				filter: { r, t: [4, 5, 6, 7] },
			});

			expect(topics?.[1]).toBe(
				'0x13a3819c440c4ef6cfe6b52e51d690b023d9e72fc23a93ab8c456e9909916b5af274bd7c70490f824714dd7b43baa18dcc5f3dd064b601e0a5fc2c8141a09fae',
			);
			expect(topics?.[2]).toBe(
				'0x38d0eb499fcceb819432c344e1ef6a3459a19be98a5b361cb230820f5ef3704009fcff966c09727fdd091dac7913a922f19a53ccd641657694f20eae69aad4c6',
			);
		});

		it('encodes an indexed tuple as the Keccak-512 hash of its padded members', () => {
			const tupleEvent: AbiEventFragment & { signature: string } = {
				anonymous: false,
				inputs: [
					{
						indexed: true,
						name: 't',
						type: 'tuple',
						components: [
							{ name: 'a', type: 'uint256' },
							{ name: 'b', type: 'bool' },
						],
					},
					{ indexed: true, name: 'd', type: 'int8' },
				],
				name: 'Tup',
				type: 'event',
				signature: encodeEventSignature('Tup((uint256,bool),int8)'),
			};
			const expected = '0x6222bc480ee38a5a8f5c4384672609b6be5ab54b67728d4a97085c38585b6534a22946bc95880cb8956da184b31b736c3c3616715931ae9ba0b403b0b7a02a11';

			expect(
				encodeEventABI(contractOptions, tupleEvent, {
					filter: { t: { a: 7, b: true }, d: -1 },
				} as unknown as Filter)
					.topics,
			).toEqual([
				tupleEvent.signature,
				expected,
				`0x${'f'.repeat(128)}`,
			]);
			// Positional form is the same value; a list of object-form tuples is an OR list.
			expect(
				encodeEventABI(contractOptions, tupleEvent, {
					filter: { t: [7, true] },
				} as unknown as Filter).topics?.[1],
			).toBe(expected);
			expect(
				encodeEventABI(contractOptions, tupleEvent, {
					filter: { t: [{ a: 7, b: true }, { a: 8, b: false }] },
				} as unknown as Filter).topics?.[1],
			).toEqual([expected, keccak512(`0x${word(8)}${word(0)}`)]);
		});

		it('flattens nested arrays in place', () => {
			const nested: AbiEventFragment & { signature: string } = {
				anonymous: false,
				inputs: [{ indexed: true, name: 'm', type: 'uint256[][]' }],
				name: 'Nested',
				type: 'event',
				signature: encodeEventSignature('Nested(uint256[][])'),
			};

			expect(
				encodeEventABI(contractOptions, nested, {
					filter: { m: [[1, 2], [3]] },
				} as unknown as Filter).topics?.[1],
			).toBe(keccak512(`0x${word(1)}${word(2)}${word(3)}`));
			expect(
				encodeEventABI(contractOptions, nested, { filter: { m: [] } } as unknown as Filter)
					.topics?.[1],
			).toBe(keccak512(new Uint8Array(0)));
		});

		it('rejects shapes that cannot be encoded with a typed error', () => {
			const fixedEvent: AbiEventFragment & { signature: string } = {
				anonymous: false,
				inputs: [{ indexed: true, name: 'arr', type: 'uint256[2]' }],
				name: 'Fixed',
				type: 'event',
				signature: encodeEventSignature('Fixed(uint256[2])'),
			};

			expect(() =>
				encodeEventABI(contractOptions, fixedEvent, { filter: { arr: [1, 2, 3] } }),
			).toThrow(AbiError);
			expect(() =>
				encodeEventABI(contractOptions, fixedEvent, { filter: { arr: 7 } }),
			).toThrow(AbiError);
			expect(() =>
				encodeEventABI(contractOptions, fixedEvent, { filter: { arr: ['x', 2] } }),
			).toThrow(AbiError);
			expect(() =>
				encodeEventABI(contractOptions, groundTruth, { filter: { t: [4, 5, 6] } }),
			).toThrow(AbiError);
		});
	});

	it('should filter by the Keccak-512 hash of the provided indexed string filter', () => {
		const encodedEventFilter = encodeEventABI(contractOptions, abiEventFragment, {
			filter: {
				str: 'str4',
			},
		});

		expect(encodedEventFilter).toMatchObject({
			topics: [
				'0x43de9092c9083b283471720e3ca42f24644007932cba3bf2459e95abbb948523e51e88ea9fee8dd21f7a7d90c6bfcf7af68fc62dbad88ef11906cdb23313f377',
				'0x5923273bba41116f255d22fb987186aae9b1c146d0cb64face9ecc7f99895db3a3f4be987564b975bd157cdd8a69485f7127662c483baf9c9bf4c6de546849d8',
				// eslint-disable-next-line no-null/no-null
				null,
				// eslint-disable-next-line no-null/no-null
				null,
			],
			address: 'Qcfec0cbee560cbd6ed89580204af71448f1fb8c577e60e9afc6e697019e2312cf3b24b98eb763627a1c38c96ecd7e7c20ba9774cb6c0a810b78e8ea529ccdc40',
		});
	});

	it('should filter by the provided bool filter', () => {
		const encodedEventFilter = encodeEventABI(contractOptions, abiEventFragment, {
			filter: {
				flag: true,
			},
		});

		expect(encodedEventFilter).toMatchObject({
			topics: [
				'0x43de9092c9083b283471720e3ca42f24644007932cba3bf2459e95abbb948523e51e88ea9fee8dd21f7a7d90c6bfcf7af68fc62dbad88ef11906cdb23313f377',
				// eslint-disable-next-line no-null/no-null
				null,
				// eslint-disable-next-line no-null/no-null
				null,
				'0x00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001',
			],
			address: 'Qcfec0cbee560cbd6ed89580204af71448f1fb8c577e60e9afc6e697019e2312cf3b24b98eb763627a1c38c96ecd7e7c20ba9774cb6c0a810b78e8ea529ccdc40',
		});
	});

	it('should encode zero, false, and empty string indexed filters', () => {
		const encodedEventFilter = encodeEventABI(contractOptions, abiEventFragment, {
			filter: { str: '', val: 0, flag: false },
		});

		expect(encodedEventFilter.topics).toStrictEqual([
			'0x43de9092c9083b283471720e3ca42f24644007932cba3bf2459e95abbb948523e51e88ea9fee8dd21f7a7d90c6bfcf7af68fc62dbad88ef11906cdb23313f377',
			'0x0eab42de4c3ceb9235fc91acffe746b29c29a8c366b7c60e4e67c466f36a4304c00fa9caf9d87976ba469bcbe06713b435f091ef2769fb160cdab33d3670680e',
			`0x${'0'.repeat(128)}`,
			`0x${'0'.repeat(128)}`,
		]);
	});

	it('should encode dynamic string and bytes topics', () => {
		const dynamicEventFragment: AbiEventFragment & { signature: string } = {
			anonymous: false,
			inputs: [
				{ indexed: true, internalType: 'string', name: 'text', type: 'string' },
				{ indexed: true, internalType: 'bytes', name: 'data', type: 'bytes' },
			],
			name: 'DynamicIndexed',
			type: 'event',
			signature: '0x7e9fffbe1a2b5c6e3357549473cb6e69f4d504c77901faed44ab2f06be029783e277cb29bfd2f9f812b36f2cab9f7b8772f62450fcb35cd22cd4cc442e41efeb',
		};
		const stringTopic = '0x283783983d4a52a3659be613da6d6b898c16d5500d699f4f3aadc314948d6d1bf855e7e05ad622a3d5bc70746259b4da5bec341a7798783f2388e78613da2c98';
		const bytesTopic = '0x6396d7ff9fff08e45e02e1bfa2ad5711324be71bb6b02a745efae0590830501e758b7863cf4c9174ceea4d2019bb33d28acd41b4011350010a386b6e223db312';

		const topics = encodeEventABI(contractOptions, dynamicEventFragment, {
			filter: { text: ['0xabcd'], data: ['0xabcd', '0xabc'] },
		}).topics;

		expect(topics?.[1]).toStrictEqual([stringTopic]);
		expect(topics?.[2]).toStrictEqual([
			bytesTopic,
			'0x7ed486b99e359c5223d8322be4a7924205583a7f31f33b8eb2c69890b9fadc86bc5f5332c3c975f7627178703c515e268afec0132414a0524fb66bfe224c2903',
		]);
	});
});
