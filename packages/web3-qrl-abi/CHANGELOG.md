# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Pass 10 audit corrections

- Bound recursive signature flattening to 64 combined tuple/array levels with AbiError (P10-ABI-1).

### Pass 9 audit corrections

- Reject non-array ABI parameter lists and tuple components with AbiError instead of raw TypeError (P9-ABI-1).

### Pass 7 audit corrections

- Accept Number.MAX_SAFE_INTEGER and its negative through ABI and typed-data encoding. Ignore undefined extra keys and empty undeclared domain keys while still requiring declared fields (P7-ABI-1/2).
- Uint8Array and Buffer inputs for string parameters now produce a typed AbiError instead of encoding their hexadecimal spelling as text (pass-6 behavior clarification).

### Pass 6 audit corrections

- Reject byte-like integer arguments in raw ABI encoding. Typed-data bool values must be JSON booleans; domains must be nonempty and declared domain fields cannot contain empty strings, matching go-qrl signing rules (P6-ABI-1, P6-ABI-2).

### Changed

- **Breaking:** Renamed `getEncodedEip712Data` to `getEncodedQRLTypedData`. Typed data must define `QRLTypedDataDomain` instead of `EIP712Domain`, changing its hashes.
- **Breaking:** `getEncodedQRLTypedData` hashes with Keccak-512, as go-qrl's typed-data signer does. Type hashes, struct hashes, array hashes and the hashes of `string` and `bytes` values are 64 bytes and fill one ABI word (`bytes64`), and the final digest is 64 bytes. Digests and signatures made with the earlier Keccak-256 encoding do not match.
- **Breaking:** `encodeFunctionSignature` returns the first 4 bytes of the Keccak-512 hash of the signature, and `encodeEventSignature` and `encodeErrorSignature` return the 64-byte hash, following Hyperion 0.4.0 (commit `0d9926a6`) and go-qrl (commit `ae7ac66`). An event topic is that whole hash; it used to be the Keccak-256 hash followed by 32 zero bytes. Contracts compiled by Hyperion 0.3.1 or earlier keep their Keccak-256 selectors and topics, which no longer match.
- **Breaking:** ABI-decoded addresses are checksummed Q addresses. `decodeLog` returns the whole 64-byte topic for a hashed indexed parameter (`string`, `bytes`, array, tuple or `function`): the topic is the Keccak-512 hash of the value.
- **Breaking:** Bare `uint` and `int` mean `uint512` and `int512`, the full QRVM word, matching Hyperion 0.3.1. Function, event, and error signatures expand these aliases to 512 bits, so `f(uint)` has the selector of `f(uint512)`. Hyperion 0.2.0 read the bare names as 256 bits: write `uint256` or `int256` explicitly for contracts compiled by it.

### Added

- ABI `function` values accept a 68-byte hex string or byte array containing a 64-byte address followed by a 4-byte selector. Encoding uses two 64-byte words, with the selector right-aligned in the second word. Arrays, tuples, and return values use the same layout.

### Fixed

- Memoize named tuple results, reserve positional event keys, and align typed-data field/schema validation with go-qrl, including rejection of fixed and multidimensional array declarations (P5-ABI-1/2/4).
- Encode finite messages with self-referencing or mutually recursive typed-data schemas without overflowing the stack.
- Accept `Uint8Array` and Node.js `Buffer` values for `bytes` and fixed-byte ABI arguments without losing their binary contents.
- Decode compiler-generated `Error(string)` and panics even when absent from the supplied ABI. Explicit error definitions take precedence. They are recognised by their Keccak-512 selectors, `0x2b24bd42` for `Error(string)` and `0x137f82bd` for `Panic(uint512)`, whose code is one 64-byte word. The Keccak-256 selectors that contracts compiled by Hyperion 0.3.1 or earlier raise (`0x08c379a0`, `0xdf75fb3b`, and `0x4e487b71` for the `Panic(uint256)` of 0.2.0) are not decoded, as in go-qrl's `abi.UnpackRevert`.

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
