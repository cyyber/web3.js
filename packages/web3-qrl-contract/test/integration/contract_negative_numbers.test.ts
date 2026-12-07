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
import Contract from '../../src';
import { createTempAccount, getSystemTestProvider } from '../fixtures/system_test_utils';
import {
	NegativeNumbersAbi,
	NegativeNumbersBytecode,
} from '../shared_fixtures/build/NegativeNumbers';

describe('Contract - NegativeNumbers.hyp', () => {
	const storedNegativeNumber = '-170141183460469231731687303715884105727';

	let contract: Contract<typeof NegativeNumbersAbi>;
	let contractDeployed: Contract<typeof NegativeNumbersAbi>;
	let account: Record<string, string>;
	let sendOptions: Record<string, string>;

	beforeAll(async () => {
		contract = new Contract(NegativeNumbersAbi, undefined, {
			provider: getSystemTestProvider(),
		});
		account = await createTempAccount();

		const deployOptions: Record<string, unknown> = {
			data: NegativeNumbersBytecode,
			arguments: [storedNegativeNumber],
		};
		sendOptions = {
			from: account.address,
			type: '2',
			// gas: '1000000',
		};

		contractDeployed = await contract.deploy(deployOptions).send(sendOptions);
	});

	it('should retrieve storedNegativeNumber', async () => {
		const response = await contractDeployed.methods.storedNegativeNumber().call();
		expect(response).toBe(BigInt(storedNegativeNumber));
	});

	it('should return storedNegativeNumber when calling oneNegativeNumber(storedNegativeNumber)', async () => {
		const transactionReceipt = await contractDeployed.methods
			.oneNegativeNumber(storedNegativeNumber)
			.send(sendOptions);

		expect(transactionReceipt.logs).toMatchObject([
			{
				topics: [
					'0xfd6b5ca316aa151b9df858dd681e3ac7f5ee51985ca5cf2f3d899c75bb85d88d75e5b26089c93b671f90d5fbf14c6b413003ea8f2f78e54985336f9246e6605a',
				],
				data: '0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff80000000000000000000000000000001',
			},
			{
				topics: [
					'0x3c93b548ed214da2f35e90a8c8bb52908d7b8a0974f534e4d49b66b805569d397ee95d50c0721b767fad57ac560b694fa49201236aab6d26c0b57616f74d00ab',
					'0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff80000000000000000000000000000001',
				],
				data: '0x',
			},
		]);
	});

	it('should return storedNegativeNumber when calling twoNegativeNumbers(storedNegativeNumber, secondNegativeNumber)', async () => {
		const secondNegativeNumber =
			'-17014118346046923173168730371588410572712039182039812039812098312';

		const transactionReceipt = await contractDeployed.methods
			.twoNegativeNumbers(storedNegativeNumber, secondNegativeNumber)
			.send(sendOptions);

		expect(transactionReceipt.logs).toMatchObject([
			{
				topics: [
					'0x1bbbc80e8d0ba5604746bda17757e6ec7ef96a99d435ca054882cf3219ceea3185774778d1268878e78af342618ca202983b4f5671994e7e801e2650d1d3a661',
				],
				data: '0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff80000000000000000000000000000001ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffd6a416919bf9968e000000000000000048c26d7f0da3fa91bf56f8',
			},
			{
				topics: [
					'0x5f3f0aeb678b0f2f87f1e63158dd43f02b2c0df38e724362aee75f582f0b991f2f441d255e454ea365c7e6152448a17c1c6f83526367ab2e57cef63d77d4b6ff',
					'0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff80000000000000000000000000000001',
					'0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffd6a416919bf9968e000000000000000048c26d7f0da3fa91bf56f8',
				],
				data: '0x',
			},
		]);
	});

	it('should return storedNegativeNumber when calling otherNegativeNumbers(storedNegativeNumber, secondNegativeNumber)', async () => {
		const secondNegativeNumber =
			'-17014118346046923173168730371588410572712039182039812039812098312';

		const transactionReceipt = await contractDeployed.methods
			.otherNegativeNumbers(storedNegativeNumber, secondNegativeNumber, 'fooBar')
			.send(sendOptions);

		expect(transactionReceipt.logs).toMatchObject([
			{
				topics: [
					'0xfaefaf3573b4cd411a26f455077a42024052b7ab807b0d10f429101bfc16b3851cc6b06ed71fef550f5ef3e6980c4870cef2cd37bde6308c13bbc7df59ae6132',
				],
				data: '0x0000000000000000000000000000000000000000000000000000000000000000ffffffffffffffffffffffffffffffff80000000000000000000000000000001ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffd6a416919bf9968e000000000000000048c26d7f0da3fa91bf56f8000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000c000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000006666f6f42617200000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000',
			},
			{
				topics: [
					'0xe7757a4a5c4a95dcb7f0c903af0a856d8c96e4a44407cb24737cb7b9138a067f8e6cb174b1b33e4c9b0554ca87bd0452a3b325b697058c65fba61eeb7ac8e458',
					'0x0000000000000000000000000000000000000000000000000000000000000000ffffffffffffffffffffffffffffffff80000000000000000000000000000001',
					'0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffd6a416919bf9968e000000000000000048c26d7f0da3fa91bf56f8',
				],
				data: '0x0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000004000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000006666f6f42617200000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000',
			},
		]);
	});
});
