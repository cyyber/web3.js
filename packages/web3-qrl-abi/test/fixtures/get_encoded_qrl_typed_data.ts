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
import { QRLTypedData } from '@theqrl/web3-types';

/**
 * string is the test title
 * QRLTypedData is the entire QRL Typed Structured Data object
 * boolean is whether the QRL typed data is Keccak-512 hashed
 * string is the encoded data expected from getEncodedQRLTypedData
 */
export const testData: [string, QRLTypedData, boolean | undefined, string][] = [
	[
		'should get encoded message without hashing, hash = undefined',
		{
			types: {
				QRLTypedDataDomain: [
					{
						name: 'name',
						type: 'string',
					},
					{
						name: 'version',
						type: 'string',
					},
					{
						name: 'chainId',
						type: 'uint256',
					},
					{
						name: 'verifyingContract',
						type: 'address',
					},
				],
				Person: [
					{
						name: 'name',
						type: 'string',
					},
					{
						name: 'wallet',
						type: 'address',
					},
				],
				Mail: [
					{
						name: 'from',
						type: 'Person',
					},
					{
						name: 'to',
						type: 'Person',
					},
					{
						name: 'contents',
						type: 'string',
					},
				],
			},
			primaryType: 'Mail',
			domain: {
				name: 'Ether Mail',
				version: '1',
				chainId: 1,
				verifyingContract:
					'Qf66D63eB29f937925bAB98a28d5AC0effBC421Ca2fd96dE918352648ca79f678faebaCB5209D52949AAf01F849AA087A42995c1c6996C3a5504960Eb88943556',
			},
			message: {
				from: {
					name: 'Cow',
					wallet: 'Q5bBAb228de3fAfa50Fd6cCefAA75d5da361a8a2A82F75CC29B257669F6EeCc4ec9303597D0b9b6C2B4eF70EFdCeE40209Ac5e440969cD005CB40F7739a96C1cD',
				},
				to: {
					name: 'Bob',
					wallet: 'Q2d09d65e6aC14659798fA27AC2aee81eC03a4Bde0aF4FdeeAee42ABc1fF2BDBDc32EaD5509D9E8426Cb1C6C48942557717d85EFf4AE7aB148f56FcAB0164B324',
				},
				contents: 'Hello, Bob!',
			},
		},
		undefined,
		'0x1901b84a78d640433c12a483df62bf58cf2abcf05516dad13a38eff698a85d0f132f6743c68980f72ef99d87760306f5f775156ffa781b727856f237074f2e9b077410838b3830cae5c0ef85a5d4f28da160635af7a9807ff639b997ca8221705a4d490732cbe33756d7b6b147170ccc3a4c2da59042341ec697cc89797c60183ed3',
	],
	[
		'should get encoded message without hashing, hash = false',
		{
			types: {
				QRLTypedDataDomain: [
					{
						name: 'name',
						type: 'string',
					},
					{
						name: 'version',
						type: 'string',
					},
					{
						name: 'chainId',
						type: 'uint256',
					},
					{
						name: 'verifyingContract',
						type: 'address',
					},
				],
				Person: [
					{
						name: 'name',
						type: 'string',
					},
					{
						name: 'wallet',
						type: 'address',
					},
				],
				Mail: [
					{
						name: 'from',
						type: 'Person',
					},
					{
						name: 'to',
						type: 'Person',
					},
					{
						name: 'contents',
						type: 'string',
					},
				],
			},
			primaryType: 'Mail',
			domain: {
				name: 'Ether Mail',
				version: '1',
				chainId: 1,
				verifyingContract:
					'Qf66D63eB29f937925bAB98a28d5AC0effBC421Ca2fd96dE918352648ca79f678faebaCB5209D52949AAf01F849AA087A42995c1c6996C3a5504960Eb88943556',
			},
			message: {
				from: {
					name: 'Cow',
					wallet: 'Q5bBAb228de3fAfa50Fd6cCefAA75d5da361a8a2A82F75CC29B257669F6EeCc4ec9303597D0b9b6C2B4eF70EFdCeE40209Ac5e440969cD005CB40F7739a96C1cD',
				},
				to: {
					name: 'Bob',
					wallet: 'Q2d09d65e6aC14659798fA27AC2aee81eC03a4Bde0aF4FdeeAee42ABc1fF2BDBDc32EaD5509D9E8426Cb1C6C48942557717d85EFf4AE7aB148f56FcAB0164B324',
				},
				contents: 'Hello, Bob!',
			},
		},
		false,
		'0x1901b84a78d640433c12a483df62bf58cf2abcf05516dad13a38eff698a85d0f132f6743c68980f72ef99d87760306f5f775156ffa781b727856f237074f2e9b077410838b3830cae5c0ef85a5d4f28da160635af7a9807ff639b997ca8221705a4d490732cbe33756d7b6b147170ccc3a4c2da59042341ec697cc89797c60183ed3',
	],
	[
		'should get the hashed encoded message, hash = true',
		{
			types: {
				QRLTypedDataDomain: [
					{
						name: 'name',
						type: 'string',
					},
					{
						name: 'version',
						type: 'string',
					},
					{
						name: 'chainId',
						type: 'uint256',
					},
					{
						name: 'verifyingContract',
						type: 'address',
					},
				],
				Person: [
					{
						name: 'name',
						type: 'string',
					},
					{
						name: 'wallet',
						type: 'address',
					},
				],
				Mail: [
					{
						name: 'from',
						type: 'Person',
					},
					{
						name: 'to',
						type: 'Person',
					},
					{
						name: 'contents',
						type: 'string',
					},
				],
			},
			primaryType: 'Mail',
			domain: {
				name: 'Ether Mail',
				version: '1',
				chainId: 1,
				verifyingContract:
					'Qf66D63eB29f937925bAB98a28d5AC0effBC421Ca2fd96dE918352648ca79f678faebaCB5209D52949AAf01F849AA087A42995c1c6996C3a5504960Eb88943556',
			},
			message: {
				from: {
					name: 'Cow',
					wallet: 'Q5bBAb228de3fAfa50Fd6cCefAA75d5da361a8a2A82F75CC29B257669F6EeCc4ec9303597D0b9b6C2B4eF70EFdCeE40209Ac5e440969cD005CB40F7739a96C1cD',
				},
				to: {
					name: 'Bob',
					wallet: 'Q2d09d65e6aC14659798fA27AC2aee81eC03a4Bde0aF4FdeeAee42ABc1fF2BDBDc32EaD5509D9E8426Cb1C6C48942557717d85EFf4AE7aB148f56FcAB0164B324',
				},
				contents: 'Hello, Bob!',
			},
		},
		true,
		'0x946e1c7a545f2bb4236ee4961bc06247d734dba3ce30c473fbd043a751e21aafe5124e36c8390a512b2d0f9ac083a4b6f8bb97678fd2834503c4313c77a3c934',
	],
	[
		'should get encoded message with array types',
		{
			types: {
				QRLTypedDataDomain: [
					{
						name: 'name',
						type: 'string',
					},
					{
						name: 'version',
						type: 'string',
					},
					{
						name: 'chainId',
						type: 'uint256',
					},
					{
						name: 'verifyingContract',
						type: 'address',
					},
				],
				ArrayData: [
					{
						name: 'array1',
						type: 'string[]',
					},
					{
						name: 'array2',
						type: 'address[]',
					},
					{
						name: 'array3',
						type: 'uint256[]',
					},
				],
			},
			primaryType: 'ArrayData',
			domain: {
				name: 'Array Data',
				version: '1',
				chainId: 1,
				verifyingContract:
					'Qf66D63eB29f937925bAB98a28d5AC0effBC421Ca2fd96dE918352648ca79f678faebaCB5209D52949AAf01F849AA087A42995c1c6996C3a5504960Eb88943556',
			},
			message: {
				array1: ['string', 'string2', 'string3'],
				array2: [
					'Qf66D63eB29f937925bAB98a28d5AC0effBC421Ca2fd96dE918352648ca79f678faebaCB5209D52949AAf01F849AA087A42995c1c6996C3a5504960Eb88943556',
					'Q5bBAb228de3fAfa50Fd6cCefAA75d5da361a8a2A82F75CC29B257669F6EeCc4ec9303597D0b9b6C2B4eF70EFdCeE40209Ac5e440969cD005CB40F7739a96C1cD',
					'Q2d09d65e6aC14659798fA27AC2aee81eC03a4Bde0aF4FdeeAee42ABc1fF2BDBDc32EaD5509D9E8426Cb1C6C48942557717d85EFf4AE7aB148f56FcAB0164B324',
				],
				array3: [123456, 654321, 42],
			},
		},
		false,
		'0x19014d012d1eacb864d9900224e743128e7461a85f577199c9f36061b572b6f2ee1a0d30952c9761a6db5caa67a6703e747436cb55b92e080fc4e6f78d682dfcc892b90226d02b6f201485161eec60eb49a51c13da8d3085330bc287910097d703309de963a637b64f01a7e5931e459a0ffbd4e1b07a81b47e21c14f03bcf2f63d61',
	],
	[
		'should get encoded message with array types',
		{
			types: {
				QRLTypedDataDomain: [
					{
						name: 'name',
						type: 'string',
					},
					{
						name: 'version',
						type: 'string',
					},
					{
						name: 'chainId',
						type: 'uint256',
					},
					{
						name: 'verifyingContract',
						type: 'address',
					},
				],
				ArrayData: [
					{
						name: 'array1',
						type: 'string[]',
					},
					{
						name: 'array2',
						type: 'address[]',
					},
					{
						name: 'array3',
						type: 'uint256[]',
					},
				],
			},
			primaryType: 'ArrayData',
			domain: {
				name: 'Array Data',
				version: '1',
				chainId: 1,
				verifyingContract:
					'Qf66D63eB29f937925bAB98a28d5AC0effBC421Ca2fd96dE918352648ca79f678faebaCB5209D52949AAf01F849AA087A42995c1c6996C3a5504960Eb88943556',
			},
			message: {
				array1: ['string', 'string2', 'string3'],
				array2: [
					'Qf66D63eB29f937925bAB98a28d5AC0effBC421Ca2fd96dE918352648ca79f678faebaCB5209D52949AAf01F849AA087A42995c1c6996C3a5504960Eb88943556',
					'Q5bBAb228de3fAfa50Fd6cCefAA75d5da361a8a2A82F75CC29B257669F6EeCc4ec9303597D0b9b6C2B4eF70EFdCeE40209Ac5e440969cD005CB40F7739a96C1cD',
					'Q2d09d65e6aC14659798fA27AC2aee81eC03a4Bde0aF4FdeeAee42ABc1fF2BDBDc32EaD5509D9E8426Cb1C6C48942557717d85EFf4AE7aB148f56FcAB0164B324',
				],
				array3: [123456, 654321, 42],
			},
		},
		true,
		'0x4e0629ce5f189c3931f4571435fe8e6642d362796732e293adf76fbce8645b9b1161274002421a55f6534889438a0b63b40afdc9ec02eec5001d9730c9d9be75',
	],
	[
		'should get encoded message with bytes32',
		{
			types: {
				QRLTypedDataDomain: [
					{
						name: 'name',
						type: 'string',
					},
					{
						name: 'version',
						type: 'string',
					},
					{
						name: 'chainId',
						type: 'uint256',
					},
					{
						name: 'verifyingContract',
						type: 'address',
					},
				],
				ArrayData: [
					{
						name: 'bytes32',
						type: 'bytes32',
					},
				],
			},
			primaryType: 'ArrayData',
			domain: {
				name: 'Array Data',
				version: '1',
				chainId: 1,
				verifyingContract:
					'Qf66D63eB29f937925bAB98a28d5AC0effBC421Ca2fd96dE918352648ca79f678faebaCB5209D52949AAf01F849AA087A42995c1c6996C3a5504960Eb88943556',
			},
			message: {
				bytes32: '0x133d00e67f2390ce846a631aeb6718a674a3923f5320b79b6d3e2f5bf146319e',
			},
		},
		false,
		'0x19014d012d1eacb864d9900224e743128e7461a85f577199c9f36061b572b6f2ee1a0d30952c9761a6db5caa67a6703e747436cb55b92e080fc4e6f78d682dfcc892b1b23ef401d5819798cd3ceafbf412a07a8c1a241a67f54c715b2b76fd33d5d5298955c9b6b804e4aa535448d598dfe7ec3b465eb8f6691204e5c9d5882f4549',
	],
	[
		'should get encoded message with bytes32',
		{
			types: {
				QRLTypedDataDomain: [
					{
						name: 'name',
						type: 'string',
					},
					{
						name: 'version',
						type: 'string',
					},
					{
						name: 'chainId',
						type: 'uint256',
					},
					{
						name: 'verifyingContract',
						type: 'address',
					},
				],
				ArrayData: [
					{
						name: 'bytes32',
						type: 'bytes',
					},
				],
			},
			primaryType: 'ArrayData',
			domain: {
				name: 'Array Data',
				version: '1',
				chainId: 1,
				verifyingContract:
					'Qf66D63eB29f937925bAB98a28d5AC0effBC421Ca2fd96dE918352648ca79f678faebaCB5209D52949AAf01F849AA087A42995c1c6996C3a5504960Eb88943556',
			},
			message: {
				bytes32: '0x133d00e67f2390ce846a631aeb6718a674a3923f5320b79b6d3e2f5bf146319e',
			},
		},
		false,
		'0x19014d012d1eacb864d9900224e743128e7461a85f577199c9f36061b572b6f2ee1a0d30952c9761a6db5caa67a6703e747436cb55b92e080fc4e6f78d682dfcc892e587a7c5fdc960f066a7acd156221479105bbac97ce266b68160b021104acb2c0d09ca83ec717dd7bef911fb95663494c4c25c5797ec60188ee77aaf76b629d1',
	],
	[
		'should get encoded message with bytes32',
		{
			types: {
				QRLTypedDataDomain: [
					{
						name: 'name',
						type: 'string',
					},
					{
						name: 'version',
						type: 'string',
					},
					{
						name: 'chainId',
						type: 'uint256',
					},
					{
						name: 'verifyingContract',
						type: 'address',
					},
				],
				ArrayData: [
					{
						name: 'bytes32',
						type: 'bytes32',
					},
				],
			},
			primaryType: 'ArrayData',
			domain: {
				name: 'Array Data',
				version: '1',
				chainId: 1,
				verifyingContract:
					'Qf66D63eB29f937925bAB98a28d5AC0effBC421Ca2fd96dE918352648ca79f678faebaCB5209D52949AAf01F849AA087A42995c1c6996C3a5504960Eb88943556',
			},
			message: {
				bytes32: '0x133d00e67f2390ce846a631aeb6718a674a3923f5320b79b6d3e2f5bf146319e',
			},
		},
		true,
		'0x2bd2ff8dfc074dc34a24d28d3feadf9665c45dde5ddb564b8dcb973fa91109005288e8a9eb09041d0d8b48715214d31a3b010235b8e58e0fa84e9429fbeb393e',
	],
	[
		'should hash a hex-looking string value as UTF-8 text',
		{
			types: {
				QRLTypedDataDomain: [{ name: 'name', type: 'string' }],
				Message: [{ name: 'value', type: 'string' }],
			},
			primaryType: 'Message',
			domain: { name: 'Test' },
			message: { value: '0x1234' },
		},
		true,
		'0x477371cb4e9768c24887a2fb78a46ce5d10d2f33781336621ad6cbf1d58cc1320d82578baf108060b2e68b29f667f6c98588d70b98157d706cd767da3a75a203',
	],
];

/**
 * string is the test title
 * QRLTypedData is the entire QRL Typed Structured Data object
 * boolean is whether the QRL typed data is Keccak-512 hashed
 * string is the encoded data expected from getEncodedQRLTypedData
 */
export const erroneousTestData: [string, QRLTypedData, boolean | undefined, Error][] = [
	[
		'should throw error: Cannot encode data: value is not of array type',
		{
			types: {
				QRLTypedDataDomain: [
					{
						name: 'name',
						type: 'string',
					},
					{
						name: 'version',
						type: 'string',
					},
					{
						name: 'chainId',
						type: 'uint256',
					},
					{
						name: 'verifyingContract',
						type: 'address',
					},
				],
				ArrayData: [
					{
						name: 'array1',
						type: 'string[]',
					},
					{
						name: 'array2',
						type: 'address[]',
					},
					{
						name: 'array3',
						type: 'uint256[]',
					},
				],
			},
			primaryType: 'ArrayData',
			domain: {
				name: 'Array Data',
				version: '1',
				chainId: 1,
				verifyingContract:
					'Qf66D63eB29f937925bAB98a28d5AC0effBC421Ca2fd96dE918352648ca79f678faebaCB5209D52949AAf01F849AA087A42995c1c6996C3a5504960Eb88943556',
			},
			message: {
				array1: ['string', 'string2', 'string3'],
				array2: 'Q2d09d65e6aC14659798fA27AC2aee81eC03a4Bde0aF4FdeeAee42ABc1fF2BDBDc32EaD5509D9E8426Cb1C6C48942557717d85EFf4AE7aB148f56FcAB0164B324',
				array3: [123456, 654321, 42],
			},
		},
		false,
		new Error('Cannot encode data: value is not of array type'),
	],
	[
		'rejects fixed arrays unsupported by the go-qrl typed-data signer',
		{
			types: {
				QRLTypedDataDomain: [
					{
						name: 'name',
						type: 'string',
					},
					{
						name: 'version',
						type: 'string',
					},
					{
						name: 'chainId',
						type: 'uint256',
					},
					{
						name: 'verifyingContract',
						type: 'address',
					},
				],
				ArrayData: [
					{
						name: 'array1',
						type: 'string[]',
					},
					{
						name: 'array2',
						type: 'address[3]',
					},
					{
						name: 'array3',
						type: 'uint256[]',
					},
				],
			},
			primaryType: 'ArrayData',
			domain: {
				name: 'Array Data',
				version: '1',
				chainId: 1,
				verifyingContract:
					'Qf66D63eB29f937925bAB98a28d5AC0effBC421Ca2fd96dE918352648ca79f678faebaCB5209D52949AAf01F849AA087A42995c1c6996C3a5504960Eb88943556',
			},
			message: {
				array1: ['string', 'string2', 'string3'],
				array2: [
					'Q2d09d65e6aC14659798fA27AC2aee81eC03a4Bde0aF4FdeeAee42ABc1fF2BDBDc32EaD5509D9E8426Cb1C6C48942557717d85EFf4AE7aB148f56FcAB0164B324',
				],
				array3: [123456, 654321, 42],
			},
		},
		false,
		new Error("Invalid typed data: invalid field 'array2' in 'ArrayData'"),
	],
	[
		"should throw error: Cannot encode data: missing data for 'array3'",
		{
			types: {
				QRLTypedDataDomain: [
					{
						name: 'name',
						type: 'string',
					},
					{
						name: 'version',
						type: 'string',
					},
					{
						name: 'chainId',
						type: 'uint256',
					},
					{
						name: 'verifyingContract',
						type: 'address',
					},
				],
				ArrayData: [
					{
						name: 'array1',
						type: 'string[]',
					},
					{
						name: 'array2',
						type: 'address[]',
					},
					{
						name: 'array3',
						type: 'uint256[]',
					},
				],
			},
			primaryType: 'ArrayData',
			domain: {
				name: 'Array Data',
				version: '1',
				chainId: 1,
				verifyingContract:
					'Qf66D63eB29f937925bAB98a28d5AC0effBC421Ca2fd96dE918352648ca79f678faebaCB5209D52949AAf01F849AA087A42995c1c6996C3a5504960Eb88943556',
			},
			message: {
				array1: ['string', 'string2', 'string3'],
				array2: [
					'Q2d09d65e6aC14659798fA27AC2aee81eC03a4Bde0aF4FdeeAee42ABc1fF2BDBDc32EaD5509D9E8426Cb1C6C48942557717d85EFf4AE7aB148f56FcAB0164B324',
				],
				array3: undefined,
			},
		},
		false,
		new Error("Cannot encode data: missing data for 'array3'"),
	],
];
