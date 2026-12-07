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
export const SimpleRevertAbi = [
	{ inputs: [], stateMutability: 'nonpayable', type: 'constructor' },
	{ inputs: [], name: 'ErrorWithNoParams', type: 'error' },
	{
		inputs: [
			{ internalType: 'uint256', name: 'code', type: 'uint256' },
			{ internalType: 'string', name: 'message', type: 'string' },
		],
		name: 'ErrorWithParams',
		type: 'error',
	},
	{ inputs: [], name: 'revertCall', outputs: [], stateMutability: 'pure', type: 'function' },
	{
		inputs: [],
		name: 'revertErrorWithNoParams',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [],
		name: 'revertErrorWithParams',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [{ internalType: 'string', name: 'revertString', type: 'string' }],
		name: 'revertSend',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
] as const;
export const SimpleRevertBytecode =
	'0x61010060805234a015610010575fa0fd5b506102d0a061001e5f395ff3fe61010060805234a015610010575fa0fd5b506004361061004c575f356101e01ca06337fecc411461005057a0639da11eec1461006557a063c65b07891461006d57a063d972fdf914610075575b5fa0fd5b61006361005e3660046101ef565b61007d565b005b610063610129565b61006361016c565b6100636101c0565b6080a051a0a201b0b1526006a152651c995d995c9d6101d21b6040b1a20152a151b0a201207f2c90f3d1a9157ed29776cb68059c8d973512ada89aeb3fa768c664eb6617cd076101011b610100b1b0b11b600160016101001b03191601610126576080516315925ea16101e11ba15260406004a2015260156044a2015274151a1a5cc81a5cc818481cd95b99081c995d995c9d61015a1b6084a2015260c4015b608051a0b103b0fd5b50565b6080516315925ea16101e11ba15260406004a2015260156044a2015274151a1a5cc81a5cc8184818d85b1b081c995d995c9d61015a1b6084a2015260c40161011d565b6080a05163043f756d6101e11ba152602a6004a201526044a101b1b0b152601c6084a201527b5468697320697320616e206572726f72207769746820706172616d736101201b60c4a201526101040161011d565b60805163d6b2c1db6101e01ba152600401608051a0b103b0fd5b63137f82bd6101e01b5f52604160045260445ffd5b5f6040a2a40312156101ff575fa0fd5ba13567ffffffffffffffffa0a21115610216575fa0fd5ba1a401b150a4603fa30112610229575fa0fd5ba135a1a1111561023b5761023b6101da565b608051603fa201603f19b0a116607f0116a101b0a3a211a1a3101715610263576102636101da565ba1608052a2a152a76040a4a70101111561027b575fa0fd5ba26040a6016040a301375fb2a101604001b2b0b25250b5b4505050505056fea26469706673582212200101ec149221626a447db4e4597226a9d43dcf3fa1128a79f54c5c69625f67006468797063430004000033';
