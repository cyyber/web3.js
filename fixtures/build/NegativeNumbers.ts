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
export const NegativeNumbersAbi = [
	{
		inputs: [{ internalType: 'int256', name: 'number', type: 'int256' }],
		stateMutability: 'nonpayable',
		type: 'constructor',
	},
	{
		anonymous: false,
		inputs: [{ indexed: false, internalType: 'int256', name: 'one', type: 'int256' }],
		name: 'OneNegativeNumber',
		type: 'event',
	},
	{
		anonymous: false,
		inputs: [{ indexed: true, internalType: 'int256', name: 'one', type: 'int256' }],
		name: 'OneNegativeNumberIndexed',
		type: 'event',
	},
	{
		anonymous: false,
		inputs: [
			{ indexed: false, internalType: 'uint256', name: 'positive', type: 'uint256' },
			{ indexed: false, internalType: 'int256', name: 'negative', type: 'int256' },
			{ indexed: false, internalType: 'string', name: 'str', type: 'string' },
		],
		name: 'OtherNegativeNumbers',
		type: 'event',
	},
	{
		anonymous: false,
		inputs: [
			{ indexed: true, internalType: 'uint256', name: 'positive', type: 'uint256' },
			{ indexed: true, internalType: 'int256', name: 'negative', type: 'int256' },
			{ indexed: false, internalType: 'string', name: 'str', type: 'string' },
		],
		name: 'OtherNegativeNumbersIndexed',
		type: 'event',
	},
	{
		anonymous: false,
		inputs: [
			{ indexed: false, internalType: 'int256', name: 'one', type: 'int256' },
			{ indexed: false, internalType: 'int256', name: 'two', type: 'int256' },
		],
		name: 'TwoNegativeNumbers',
		type: 'event',
	},
	{
		anonymous: false,
		inputs: [
			{ indexed: true, internalType: 'int256', name: 'one', type: 'int256' },
			{ indexed: true, internalType: 'int256', name: 'two', type: 'int256' },
		],
		name: 'TwoNegativeNumbersIndexed',
		type: 'event',
	},
	{
		inputs: [{ internalType: 'int256', name: 'number', type: 'int256' }],
		name: 'oneNegativeNumber',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [
			{ internalType: 'int256', name: 'number', type: 'int256' },
			{ internalType: 'int256', name: 'number2', type: 'int256' },
			{ internalType: 'string', name: 'str', type: 'string' },
		],
		name: 'otherNegativeNumbers',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [],
		name: 'storedNegativeNumber',
		outputs: [{ internalType: 'int256', name: '', type: 'int256' }],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{ internalType: 'int256', name: 'number', type: 'int256' },
			{ internalType: 'int256', name: 'number2', type: 'int256' },
		],
		name: 'twoNegativeNumbers',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
] as const;
export const NegativeNumbersBytecode =
	'0x61010060805234a015610010575fa0fd5b506080516104fc3803a06104fca339a1016080a1b05261002fb1610055565b5fa054600160016101001b031916600160016101001b03b2b0b216b1b0b117b05561007c565b5f6040a2a4031215610065575fa0fd5ba151a0601f0ba114610075575fa0fd5bb3b2505050565b610473a06100895f395ff3fe61010060805234a015610010575fa0fd5b506004361061004c575f356101e01ca06304b571131461005057a063a401783d1461006557a063c01a80ce1461007857a063cfe6c2761461009b575b5fa0fd5b61006361005e3660046102ed565b6100ae565b005b61006361007336600461031e565b610164565b5f54610084b0601f0ba1565b608051601fb1b0b10ba152604001608051a0b103b0f35b6100636100a936600461033e565b61020c565b6080a051601fa4a10ba252a3b00b6040a201529f1bbbc80e8d0ba5604746bda17757e6ec7ef96a99d435ca054882cf3219ceea3185774778d1268878e78af342618ca202983b4f5671994e7e801e2650d1d3a661b101608051a0b103b0c1a0601f0ba2601f0b9f5f3f0aeb678b0f2f87f1e63158dd43f02b2c0df38e724362aee75f582f0b991f2f441d255e454ea365c7e6152448a17c1c6f83526367ab2e57cef63d77d4b6ff608051608051a0b103b0c35050565b608051601fa2b00ba1529ffd6b5ca316aa151b9df858dd681e3ac7f5ee51985ca5cf2f3d899c75bb85d88d75e5b26089c93b671f90d5fbf14c6b413003ea8f2f78e54985336f9246e6605ab0604001608051a0b103b0c1608051601fa2b00bb09f3c93b548ed214da2f35e90a8c8bb52908d7b8a0974f534e4d49b66b805569d397ee95d50c0721b767fad57ac560b694fa49201236aab6d26c0b57616f74d00abb05fb0c250565b9ffaefaf3573b4cd411a26f455077a42024052b7ab807b0d10f429101bfc16b3851cc6b06ed71fef550f5ef3e6980c4870cef2cd37bde6308c13bbc7df59ae6132a4a4a4a4608051610261b4b3b2b1b06103ed565b608051a0b103b0c1a2601f0ba4600160016101001b03169fe7757a4a5c4a95dcb7f0c903af0a856d8c96e4a44407cb24737cb7b9138a067f8e6cb174b1b33e4c9b0554ca87bd0452a3b325b697058c65fba61eeb7ac8e458a4a46080516102c9b2b1b0610422565b608051a0b103b0c350505050565ba035601fa1b00ba1146102e8575fa0fd5bb1b050565b5fa06080a3a50312156102fe575fa0fd5b610307a36102d7565bb1506103156040a4016102d7565bb050b250b2b050565b5f6040a2a403121561032e575fa0fd5b610337a26102d7565bb3b2505050565b5fa05fa060c0a5a7031215610351575fa0fd5b61035aa56102d7565bb3506103686040a6016102d7565bb2506080a5013567ffffffffffffffffa0a21115610384575fa0fd5ba1a701b150a7603fa30112610397575fa0fd5ba135a1a111156103a5575fa0fd5ba86040a2a5010111156103b6575fa0fd5bb5b8b4b75050604001b4505050565ba1a352a1a16040a50137505fa2a2016040b0a101b1b0b152603fb0b101603f1916b0b10101b0565b6001a06101001b03a516a152a3601f0b6040a2015260c06080a201525f61041860c0a301a4a66103c5565bb6b5505050505050565b6040a1525f6104356040a301a4a66103c5565bb4b35050505056fea264697066735822122084191d9f80ba197a2a8a258da9ad17ec06b1b52e7c3be99f851e63c51073350b6468797063430004000033';
