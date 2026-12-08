# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- **Breaking:** `getBlockByHash`, `getBlockTransactionCountByHash` and `getTransactionByBlockHashAndIndex` validate the block hash as `bytes64`: go-qrl's block hashes are 64-byte Keccak-512 digests. A 32-byte hash is rejected with a `Web3ValidatorError`.
- **Breaking:** `getTransactionByHash` and `getTransactionReceipt` validate the transaction hash as `bytes64`: go-qrl's transaction hashes are 64-byte Keccak-512 digests. A 32-byte hash is rejected with a `Web3ValidatorError`.
- **Breaking:** `getProof` validates every storage key as `bytes64`: go-qrl's storage keys are 64 bytes. A 32-byte key throws `Web3ValidatorError`.

### Removed

- **Breaking:** Removed `getProtocolVersion`, `getCompilers`, and `compileHyperion` and their `qrl_protocolVersion`, `qrl_getCompilers`, and `qrl_compileHyperion` RPC calls. These methods are not implemented by go-qrl.

<!-- EXAMPLE

## [1.0.0]

### Added

- I've added feature XY (#1000)

### Changed

- I've cleaned up XY (#1000)

### Deprecated

- I've deprecated XY (#1000)

### Removed

- I've removed XY (#1000)

### Fixed

- I've fixed XY (#1000)

### Security

- I've improved the security in XY (#1000)

-->
