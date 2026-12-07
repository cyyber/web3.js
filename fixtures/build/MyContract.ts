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
export const MyContractAbi = [
	{
		inputs: [],
		name: 'getAttr',
		outputs: [{ internalType: 'string', name: '', type: 'string' }],
		stateMutability: 'view',
		type: 'function',
	},
] as const;
export const MyContractBytecode =
	'0x61010060805234a015610010575fa0fd5b506101a6a061001e5f395ff3fe61010060805234a015610010575fa0fd5b506004361061002b575f356101e01ca063d9b3bb8c1461002f575b5fa0fd5b61003761004d565b608051610044b1b06100e6565b608051a0b103b0f35b60c05fa05461005bb0610137565ba0603f016040a0b10402604001608051b0a101608052a0b2b1b0a1600160016101001b0316a152604001a2a054610091b0610137565ba0156100dc57a0603f106100b357610100a0a3540402a352b1604001b16100dc565ba201b1b05f5260405f21b05ba154a152b0600101b0604001a0a3116100bf57a2b003603f16a201b15b5050505050b050b0565b6040a1525fa251a06040a40152a06040a5016080a5015e603fa116a01561012257a0a203a401608001a0515f196003a5b01b6101f8161c1916b0525b50603f01603f1916b1b0b101608001b2b15050565b6001a1a11cb0a216a061014b57607fa216b1505b6040a210a10361016a5763137f82bd6101e01b5f52602260045260445ffd5b50b1b05056fea264697066735822122047acdea56d6478c5ace9d2c9004eb03bc09f7dc55f214a0ec6eef08e7fc6577b6468797063430004000033';
