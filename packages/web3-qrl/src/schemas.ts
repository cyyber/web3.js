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
export const accessListItemSchema = {
	type: 'object',
	properties: {
		address: {
			format: 'address',
		},
		// Storage keys are 64 bytes on QRL: go-qrl's `common.StorageKey` is a `common.Hash512` and
		// an access-list tuple carries `[]common.Hash512` (`getStorageSlotNumForLongString` hashes
		// a 64-byte word with Keccak-512 and the whole digest is the key).
		storageKeys: {
			type: 'array',
			items: {
				format: 'bytes64',
			},
		},
	},
};

export const accessListSchema = {
	type: 'array',
	items: {
		...accessListItemSchema,
	},
};

export const accessListResultSchema = {
	type: 'object',
	properties: {
		accessList: {
			...accessListSchema,
		},
		gasUsed: {
			type: 'string',
		},
		// Set by go-qrl when the simulated call failed; without it a reverted simulation was
		// indistinguishable from a successful one (L-73).
		error: {
			type: 'string',
		},
	},
};

export const chainSchema = {
	type: 'string',
	enum: ['mainnet'],
};

export const hardforkSchema = {
	type: 'string',
	enum: ['zond'],
};

export const customChainSchema = {
	type: 'object',
	properties: {
		name: {
			format: 'string',
		},
		networkId: {
			format: 'uint',
		},
		chainId: {
			format: 'uint',
		},
	},
};

export const transactionSchema = {
	type: 'object',
	properties: {
		from: {
			format: 'address',
		},
		to: {
			oneOf: [{ format: 'address' }, { type: 'null' }],
		},
		value: {
			format: 'uint',
		},
		gas: {
			format: 'uint',
		},
		effectiveGasPrice: {
			format: 'uint',
		},
		type: {
			format: 'uint',
		},
		maxFeePerGas: {
			format: 'uint',
		},
		maxPriorityFeePerGas: {
			format: 'uint',
		},
		accessList: {
			...accessListSchema,
		},
		data: {
			format: 'bytes',
		},
		input: {
			format: 'bytes',
		},
		nonce: {
			format: 'uint',
		},
		chain: { ...chainSchema },
		hardfork: { ...hardforkSchema },
		chainId: {
			format: 'uint',
		},
		networkId: {
			format: 'uint',
		},
		common: {
			type: 'object',
			properties: {
				customChain: { ...customChainSchema },
				baseChain: {
					...chainSchema,
				},
				hardfork: {
					...hardforkSchema,
				},
			},
		},
		gasLimit: {
			format: 'uint',
		},
		descriptor: {
			format: 'bytes',
		},
		extraParams: {
			format: 'bytes',
		},
		signature: {
			format: 'bytes',
		},
		publicKey: {
			format: 'bytes',
		},
	},
};

export const transactionInfoSchema = {
	type: 'object',
	properties: {
		...transactionSchema.properties,
		// A Keccak-512 block hash, as is the transaction's own `hash`.
		blockHash: {
			nullable: true,
			format: 'bytes64',
		},
		blockNumber: {
			nullable: true,
			format: 'uint',
		},
		hash: {
			format: 'bytes64',
		},
		transactionIndex: {
			nullable: true,
			format: 'uint',
		},
		from: {
			format: 'address',
		},
		to: {
			oneOf: [{ format: 'address' }, { type: 'null' }],
		},
		value: {
			format: 'uint',
		},
		gas: {
			format: 'uint',
		},
		effectiveGasPrice: {
			format: 'uint',
		},
		type: {
			format: 'uint',
		},
		maxFeePerGas: {
			format: 'uint',
		},
		maxPriorityFeePerGas: {
			format: 'uint',
		},
		accessList: {
			...accessListSchema,
		},
		data: {
			format: 'bytes',
		},
		input: {
			format: 'bytes',
		},
		nonce: {
			format: 'uint',
		},
		gasLimit: {
			format: 'uint',
		},
		descriptor: {
			format: 'bytes',
		},
		extraParams: {
			format: 'bytes',
		},
		signature: {
			format: 'bytes',
		},
		publicKey: {
			format: 'bytes',
		},
		// The effective gas price go-qrl reports for a mined transaction (L-73). It is an output
		// field only: a `gasPrice` given as input is rejected (L-50).
		gasPrice: {
			format: 'uint',
		},
	},
};

export const withdrawalsSchema = {
	type: 'object',
	properties: {
		index: {
			format: 'uint',
		},
		validatorIndex: {
			format: 'uint',
		},
		address: {
			format: 'address',
		},
		amount: {
			format: 'uint',
		},
	},
};

// go-qrl hashes blocks and tries with Keccak-512: the block hash, the parent hash and the
// header's state, transactions, receipts and withdrawals roots are 64 bytes (`common.Hash512`).
// Transaction hashes are Keccak-512 digests as well, and `prevRandao` is 64 bytes too.
export const blockSchema = {
	type: 'object',
	properties: {
		parentHash: {
			format: 'bytes64',
		},
		miner: {
			nullableWhen: 'hash',
			format: 'address',
		},
		stateRoot: {
			format: 'bytes64',
		},
		transactionsRoot: {
			format: 'bytes64',
		},
		receiptsRoot: {
			format: 'bytes64',
		},
		logsBloom: {
			format: 'bytes256',
		},
		number: {
			format: 'uint',
		},
		gasLimit: {
			format: 'uint',
		},
		gasUsed: {
			format: 'uint',
		},
		timestamp: {
			format: 'uint',
		},
		extraData: {
			format: 'bytes',
		},
		prevRandao: {
			format: 'bytes64',
		},
		baseFeePerGas: {
			format: 'uint',
		},
		size: {
			format: 'uint',
		},
		transactions: {
			oneOf: [
				{
					type: 'array',
					items: {
						...transactionInfoSchema,
					},
				},
				{
					type: 'array',
					items: {
						format: 'bytes64',
					},
				},
			],
		},
		hash: {
			nullableWhen: 'miner',
			format: 'bytes64',
		},
		withdrawalsRoot: {
			format: 'bytes64',
		},
		withdrawals: {
			type: 'array',
			items: {
				...withdrawalsSchema,
			},
		},
	},
};

export const blockHeaderSchema = {
	type: 'object',
	properties: {
		author: {
			format: 'bytes32',
		},
		hash: {
			format: 'bytes64',
		},
		parentHash: {
			format: 'bytes64',
		},
		receiptsRoot: {
			format: 'bytes64',
		},
		miner: {
			format: 'address',
		},
		stateRoot: {
			format: 'bytes64',
		},
		transactionsRoot: {
			format: 'bytes64',
		},
		withdrawalsRoot: {
			format: 'bytes64',
		},
		logsBloom: {
			format: 'bytes256',
		},
		number: {
			format: 'uint',
		},
		gasLimit: {
			format: 'uint',
		},
		gasUsed: {
			format: 'uint',
		},
		timestamp: {
			format: 'uint',
		},
		extraData: {
			format: 'bytes',
		},
		size: {
			format: 'uint',
		},
		baseFeePerGas: {
			format: 'uint',
		},
		excessDataGas: {
			format: 'uint',
		},
		prevRandao: {
			format: 'bytes64',
		},
		transactions: {
			type: 'array',
			items: {
				format: 'bytes64',
			},
		},
		withdrawals: {
			type: 'array',
			items: {
				...withdrawalsSchema,
			},
		},
	},
};

export const logSchema = {
	type: 'object',
	properties: {
		removed: {
			format: 'bool',
		},
		logIndex: {
			format: 'uint',
		},
		transactionIndex: {
			format: 'uint',
		},
		transactionHash: {
			format: 'bytes64',
		},
		blockHash: {
			format: 'bytes64',
		},
		blockNumber: {
			format: 'uint',
		},
		address: {
			format: 'address',
		},
		data: {
			format: 'bytes',
		},
		topics: {
			type: 'array',
			items: {
				format: 'bytes64',
			},
		},
	},
};
// The fields of go-qrl's `qrl_syncing` reply (`internal/qrlapi/api.go`); Ethereum's
// `knownStates`/`pulledStates` occur only in subscription progress, not this RPC reply.
export const syncSchema = {
	type: 'object',
	properties: {
		startingBlock: {
			format: 'uint',
		},
		currentBlock: {
			format: 'uint',
		},
		highestBlock: {
			format: 'uint',
		},
		syncedAccounts: {
			format: 'uint',
		},
		syncedAccountBytes: {
			format: 'uint',
		},
		syncedBytecodes: {
			format: 'uint',
		},
		syncedBytecodeBytes: {
			format: 'uint',
		},
		syncedStorage: {
			format: 'uint',
		},
		syncedStorageBytes: {
			format: 'uint',
		},
		healedTrienodes: {
			format: 'uint',
		},
		healedTrienodeBytes: {
			format: 'uint',
		},
		healedBytecodes: {
			format: 'uint',
		},
		healedBytecodeBytes: {
			format: 'uint',
		},
		healingTrienodes: {
			format: 'uint',
		},
		healingBytecode: {
			format: 'uint',
		},
	},
};

// downloader.SyncingResult uses JSON numbers and includes the two state counters.
export const syncSubscriptionSchema = {
	...syncSchema,
	properties: {
		...syncSchema.properties,
		knownStates: { format: 'uint' },
		pulledStates: { format: 'uint' },
	},
};

export const transactionReceiptSchema = {
	type: 'object',
	properties: {
		transactionHash: {
			format: 'bytes64',
		},
		transactionIndex: {
			format: 'uint',
		},
		blockHash: {
			format: 'bytes64',
		},
		blockNumber: {
			format: 'uint',
		},
		from: {
			format: 'address',
		},
		to: {
			nullable: true,
			format: 'address',
		},
		cumulativeGasUsed: {
			format: 'uint',
		},
		gasUsed: {
			format: 'uint',
		},
		effectiveGasPrice: {
			format: 'uint',
		},
		contractAddress: {
			nullable: true,
			format: 'address',
		},
		logs: {
			type: 'array',
			items: {
				...logSchema,
			},
		},
		logsBloom: {
			format: 'bytes',
		},
		status: {
			format: 'uint',
		},
		type: {
			format: 'uint',
		},
	},
};

export const SignatureObjectSchema = {
	type: 'object',
	properties: {
		messageHash: {
			format: 'bytes',
		},
		message: {
			format: 'bytes',
		},
		signature: {
			format: 'bytes',
		},
	},
};
export const feeHistorySchema = {
	type: 'object',
	properties: {
		oldestBlock: {
			format: 'uint',
		},
		baseFeePerGas: {
			type: 'array',
			items: {
				format: 'uint',
			},
		},
		reward: {
			type: 'array',
			items: {
				type: 'array',
				items: {
					format: 'uint',
				},
			},
		},
		gasUsedRatio: {
			type: 'array',
			items: {
				type: 'number',
			},
		},
	},
};

// go-qrl returns a storage key as it was asked for when that was a 64-byte key, and as a
// quantity of up to 512 bits otherwise (`internal/qrlapi` `GetProof`).
export const storageProofSchema = {
	type: 'object',
	properties: {
		key: {
			oneOf: [{ format: 'uint512' }, { format: 'bytes64' }],
		},
		value: {
			format: 'uint512',
		},
		proof: {
			type: 'array',
			items: {
				format: 'bytes',
			},
		},
	},
};

// The code hash and the storage root are Keccak-512 digests (`common.Hash512`), like every
// other state hash on QRL.
export const accountSchema = {
	type: 'object',
	properties: {
		address: {
			format: 'address',
		},
		balance: {
			format: 'uint',
		},
		codeHash: {
			format: 'bytes64',
		},
		nonce: {
			format: 'uint',
		},
		storageHash: {
			format: 'bytes64',
		},
		accountProof: {
			type: 'array',
			items: {
				format: 'bytes',
			},
		},
		storageProof: {
			type: 'array',
			items: {
				...storageProofSchema,
			},
		},
	},
};
