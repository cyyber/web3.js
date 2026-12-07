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
export const QRNSRegistryAbi = [
	{ inputs: [], stateMutability: 'nonpayable', type: 'constructor' },
	{
		anonymous: false,
		inputs: [
			{ indexed: true, internalType: 'address', name: 'owner', type: 'address' },
			{ indexed: true, internalType: 'address', name: 'operator', type: 'address' },
			{ indexed: false, internalType: 'bool', name: 'approved', type: 'bool' },
		],
		name: 'ApprovalForAll',
		type: 'event',
	},
	{
		anonymous: false,
		inputs: [
			{ indexed: true, internalType: 'bytes32', name: 'node', type: 'bytes32' },
			{ indexed: true, internalType: 'bytes32', name: 'label', type: 'bytes32' },
			{ indexed: false, internalType: 'address', name: 'owner', type: 'address' },
		],
		name: 'NewOwner',
		type: 'event',
	},
	{
		anonymous: false,
		inputs: [
			{ indexed: true, internalType: 'bytes32', name: 'node', type: 'bytes32' },
			{ indexed: false, internalType: 'address', name: 'resolver', type: 'address' },
		],
		name: 'NewResolver',
		type: 'event',
	},
	{
		anonymous: false,
		inputs: [
			{ indexed: true, internalType: 'bytes32', name: 'node', type: 'bytes32' },
			{ indexed: false, internalType: 'uint64', name: 'ttl', type: 'uint64' },
		],
		name: 'NewTTL',
		type: 'event',
	},
	{
		anonymous: false,
		inputs: [
			{ indexed: true, internalType: 'bytes32', name: 'node', type: 'bytes32' },
			{ indexed: false, internalType: 'address', name: 'owner', type: 'address' },
		],
		name: 'Transfer',
		type: 'event',
	},
	{
		inputs: [
			{ internalType: 'address', name: 'owner', type: 'address' },
			{ internalType: 'address', name: 'operator', type: 'address' },
		],
		name: 'isApprovedForAll',
		outputs: [{ internalType: 'bool', name: '', type: 'bool' }],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [{ internalType: 'bytes32', name: 'node', type: 'bytes32' }],
		name: 'owner',
		outputs: [{ internalType: 'address', name: '', type: 'address' }],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [{ internalType: 'bytes32', name: 'node', type: 'bytes32' }],
		name: 'recordExists',
		outputs: [{ internalType: 'bool', name: '', type: 'bool' }],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [{ internalType: 'bytes32', name: 'node', type: 'bytes32' }],
		name: 'resolver',
		outputs: [{ internalType: 'address', name: '', type: 'address' }],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{ internalType: 'address', name: 'operator', type: 'address' },
			{ internalType: 'bool', name: 'approved', type: 'bool' },
		],
		name: 'setApprovalForAll',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [
			{ internalType: 'bytes32', name: 'node', type: 'bytes32' },
			{ internalType: 'address', name: 'owner', type: 'address' },
		],
		name: 'setOwner',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [
			{ internalType: 'bytes32', name: 'node', type: 'bytes32' },
			{ internalType: 'address', name: 'owner', type: 'address' },
			{ internalType: 'address', name: 'resolver', type: 'address' },
			{ internalType: 'uint64', name: 'ttl', type: 'uint64' },
		],
		name: 'setRecord',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [
			{ internalType: 'bytes32', name: 'node', type: 'bytes32' },
			{ internalType: 'address', name: 'resolver', type: 'address' },
		],
		name: 'setResolver',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [
			{ internalType: 'bytes32', name: 'node', type: 'bytes32' },
			{ internalType: 'bytes32', name: 'label', type: 'bytes32' },
			{ internalType: 'address', name: 'owner', type: 'address' },
		],
		name: 'setSubnodeOwner',
		outputs: [{ internalType: 'bytes32', name: '', type: 'bytes32' }],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [
			{ internalType: 'bytes32', name: 'node', type: 'bytes32' },
			{ internalType: 'bytes32', name: 'label', type: 'bytes32' },
			{ internalType: 'address', name: 'owner', type: 'address' },
			{ internalType: 'address', name: 'resolver', type: 'address' },
			{ internalType: 'uint64', name: 'ttl', type: 'uint64' },
		],
		name: 'setSubnodeRecord',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [
			{ internalType: 'bytes32', name: 'node', type: 'bytes32' },
			{ internalType: 'uint64', name: 'ttl', type: 'uint64' },
		],
		name: 'setTTL',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [{ internalType: 'bytes32', name: 'node', type: 'bytes32' }],
		name: 'ttl',
		outputs: [{ internalType: 'uint64', name: '', type: 'uint64' }],
		stateMutability: 'view',
		type: 'function',
	},
] as const;
export const QRNSRegistryBytecode =
	'0x61010060805234a015610010575fa0fd5b505fa0a052604052339f3021fe035b86907b147d9a0f9dd67ea13561e439072672af02648e263a49e7ed3582a862e578964ae6f6107b9fe20bec8d4a4cc85491f8d152601df5a3c016e455610a04a06100685f395ff3fe61010060805234a015610010575fa0fd5b50600436106100b3575f356101e01ca063b0da21a81161007057a063b0da21a81461017b57a063b3579e671461018e57a063c0a29057146101cb57a063c9f39b31146101de57a063ca378e351461020a57a063e7a9d08d14610237575fa0fd5ba06309562c8f146100b757a06309b0c551146100cc57a0634f39e80f1461012157a063725cf7e71461013457a06379d57b101461015557a0637fb1fc5714610168575b5fa0fd5b6100ca6100c536600461079a565b610264565b005b6101036100da3660046107c2565b600160016101001b0319165fb0a1526040a1b0526080b0216002015467ffffffffffffffff16b0565b60805167ffffffffffffffffb0b116a1526040015b608051a0b103b0f35b6100ca61012f3660046107e2565b61031e565b6101476101423660046107c2565b61039e565b608051b0a152604001610118565b6100ca61016336600461082b565b6103cd565b6100ca61017636600461086f565b6103e8565b6100ca61018936600461079a565b610409565b6101bb61019c3660046108c4565b5fb1a25260016040b0a1526080a0a421b2a452b1b052b0215460ff16b0565b608051b01515a152604001610118565b6100ca6101d93660046108e4565b6104a2565b6101bb6101ec3660046107c2565b600160016101001b0319165fb0a1526040a1b0526080b021541515b0565b6101476102183660046107c2565b600160016101001b0319165fb0a1526040a1b0526080b02160010154b0565b61024a610245366004610915565b610564565b608051600160016101001b0319b0b116a152604001610118565b600160016101001b0319a2165fb0a1526040a1b0526080b02154a2b033a114a06102a657505fa1a15260016040b0a1526080a0a32133a452b0b152b0215460ff165b6102ae575fa0fd5b6102b8a4a461066f565b608051a3a152600160016101001b0319a516b09f4cad49a06f06107a03b994981fa19a5b09de5bd484c5b848ea07ba5a72e83256ca1f639d76e5bbdca697962e784239abff921335d882422b228ac0a963b78516b0604001608051a0b103b0c250505050565b335fa1a15260016040b0a1526080a0a321a6a452a252b1a2b021a05460ff1916a51515b0a117b0b155b151b1a252a4b2b19f93252639b8db40eb8631a6f40aac12bbc5b600d4618b9d29a8f6fc36b9d9d3e2674533795f5b86a37b8b328362e0c588e35842d45b61d071fdc7c27b3bb4d9e9b101608051a0b103b0c35050565b600160016101001b0319a1165fb0a1526040a1b0526080a1215430a1036103c757505fb2b15050565bb2b15050565b6103d7a4a4610264565b6103e2a4a3a361068c565b50505050565b5f6103f4a6a6a6610564565bb050610401a1a4a461068c565b505050505050565b600160016101001b0319a2165fb0a1526040a1b0526080b02154a2b033a114a061044b57505fa1a15260016040b0a1526080a0a32133a452b0b152b0215460ff165b610453575fa0fd5b608051a3a152600160016101001b0319a516b05fa051604061094fa339a151b152b0604001608051a0b103b0c25050600160016101001b0319b0b1165fb0a1526040a1b0526080b02160010155565b600160016101001b0319a2165fb0a1526040a1b0526080b02154a2b033a114a06104e457505fa1a15260016040b0a1526080a0a32133a452b0b152b0215460ff165b6104ec575fa0fd5b60805167ffffffffffffffffa416a152600160016101001b0319a516b05fa051604061098fa339a151b152b0604001608051a0b103b0c25050600160016101001b0319b1b0b1165fb0a1526040a1b0526080b021600201a05467ffffffffffffffff191667ffffffffffffffffb0b216b1b0b117b055565b600160016101001b0319a3165fb0a1526040a1b0526080a12154a4b033a114a06105a657505fa1a15260016040b0a1526080a0a32133a452b0b152b0215460ff165b6105ae575fa0fd5b6080a051600160016101001b0319a0a9166040a30152a7166060a201525fb1016080516040a1a30303a152b0608052a051b0604001206101001bb0506105f4a1a661066f565ba5600160016101001b031916a7600160016101001b0319169f9b4808080785f99658aaecb0beab1f3a94dd7f6694f2b9157e53c52880385590abeb1509574571b375763f87a82cf957cc01b3edf0c8eb0ed98d988a7ea4fc3ca760805161065db1a152604001b0565b608051a0b103b0c3b6b5505050505050565b600160016101001b0319b0b1165fb0a1526040a1b0526080b02155565b600160016101001b0319a3165fb0a1526040a1b0526080b02160010154a2146106ee57600160016101001b0319a3165fa1a1526040a1a1526080b1a2b021600101a5b055b051a4a1525fa051604061094fa339a151b152b101608051a0b103b0c25b600160016101001b0319a3165fb0a1526040a1b0526080b0216002015467ffffffffffffffffa2a116b1161461077857600160016101001b0319a3165fa1a1526040a1a1526080b1a2b021600201a05467ffffffffffffffff191667ffffffffffffffffa616b0a117b0b155b151b1a2525fa051604061098fa339a151b152b101608051a0b103b0c25b505050565ba035600160016101001b0319a116a114610795575fa0fd5bb1b050565b5fa06080a3a50312156107ab575fa0fd5b6107b4a361077d565bb46040b3b0b30135b3505050565b5f6040a2a40312156107d2575fa0fd5b6107dba261077d565bb3b2505050565b5fa06080a3a50312156107f3575fa0fd5ba235b1506040a30135a01515a114610809575fa0fd5ba0b15050b250b2b050565ba03567ffffffffffffffffa116a114610795575fa0fd5b5fa05fa0610100a5a703121561083f575fa0fd5b610848a561077d565bb3506040a50135b2506080a50135b15061086460c0a601610814565bb050b2b5b1b450b250565b5fa05fa05f610140a6a8031215610884575fa0fd5b61088da661077d565bb45061089b6040a70161077d565bb3506080a60135b25060c0a60135b1506108b8610100a701610814565bb050b2b550b2b5b0b350565b5fa06080a3a50312156108d5575fa0fd5b5050a035b26040b0b10135b150565b5fa06080a3a50312156108f5575fa0fd5b6108fea361077d565bb15061090c6040a401610814565bb050b250b2b050565b5fa05f60c0a4a6031215610927575fa0fd5b610930a461077d565bb25061093e6040a50161077d565bb1506080a40135b050b250b250b256fe7531bbb09d403611fcb5b2b63907412b59e82b5e3ea03ab76ee0f0a87271221da21648b90face3a6cb90e9899038fd393d3d5a81f2677d36c0945e46a8a4f745d2bd2c9f466a50dfc75abf97b490bc35e779f15eafee86cd2aeeb7c911139058b7d2249af13df6c54bcab4ec5b906d7a847e276015498e0ba436b5715243598fa2646970667358221220a501bd8abb1263457427d5b20af00809744fd97a28f8ab36c9b94f64e08aedcd6468797063430004000033';
