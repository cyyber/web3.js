# Hyperion ABI compatibility fixtures

`hyperion-0.4.0.json` holds ABI conformance vectors for a Hyperion that derives
function selectors, error selectors and event topics with Keccak-512 (Hyperion
0.4.0, since commit `0d9926a6`): a selector is the first 4 bytes of the hash of
the signature and an event topic is the whole 64-byte hash. It replaces
`hyperion-0.3.1.json`, whose selectors and topics were Keccak-256 ones.

The file is a copy of go-qrl's `accounts/abi/testdata/hyperion-0.4.0.json` at
commit `ae7ac66b2d914c9a2d6b1b4fa7a6af4f0cccdbc6`, where
`TestHyperionABICompatibility` and `TestHyperionSelectorCompatibility` read it.
Keep the two copies identical.

The fixture was compiled from `AbiCompatibility.hyp` using
`0.4.0-ci.2026.10.17+commit.c6b6db4b.Linux.g++` with optimization enabled (200
runs). That is a development build from before the 0.4.0 release, as the
`compilerNote` field of the JSON records. The complete compiler input, the
compiler's ABI, the deployed bytecode and the method selectors are stored in
the JSON. Every expected byte was obtained by executing that bytecode in
go-qrl's VM at the commit named in `vm`
(`706988a402959859e099cfe926f8f27c26cef6bd`). None comes from an SDK encoder.

The pinned `@theqrl/hypc` 0.4.0 is the first release with the Keccak-512 change
and compiles the source. Version 0.3.1 refused it, because of the source's
`pragma hyperion >0.3.1`, rather than produce Keccak-256 selectors. The
committed file is still the one from the development build, so that it stays
identical to go-qrl's copy. Regenerate it together with go-qrl's; the
`compilerNote` field then goes away.

To regenerate, edit `AbiCompatibility.hyp` or the case list in
`scripts/abi-fixture/generate.js` and run, with Go and a go-qrl checkout:

```bash
node scripts/abi-fixture/generate.js ../go-qrl
```

The script compiles the source with the pinned `@theqrl/hypc`, takes selectors
from `qrvm.methodIdentifiers` and executes every call with `runtime.Execute`
and a gas limit of 10,000,000, each against empty state. The go-qrl checkout is
not modified: `scripts/abi-fixture/run_vm.go` is compiled into it through a
build overlay. Call arguments are written by hand in the script, one 64-byte
word at a time.

| Key      | Content                                                                                                                                                                                                                                     |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cases`  | Methods that return `bytes`. `encoded` is the compiler's `abi.encode` or `abi.encodePacked` output (`packed: true`) with the outer encoding of the return value removed. Panic cases (`panic: true`) store the raw revert payload.          |
| `calls`  | Methods with arguments. `signature` uses bare `uint` and `int`; `canonical` is the compiler's signature. `callData` is the selector and arguments, `returned` the raw return data. `echo` returns `abi.encode` of the arguments it decoded. |
| `errors` | The raw revert payload of a custom error and of `Error(string)`.                                                                                                                                                                            |
| `events` | The 64-byte topics and the data of an event with indexed `address`, `bytes64` and `uint` parameters.                                                                                                                                        |

The cases cover bare `uint` and `int` as 512-bit integers, explicit 256-bit
and 512-bit integers, external function values with dynamic arguments, fixed
and dynamic function arrays, functions in dynamic tuples, packed scalars and
arrays, public getters with full-word indices and wide mapping keys, custom
errors, `Error(string)`, events with 64-byte topics and the compiler panics
`0x01`, `0x12` and `0x32`.

Contracts compiled by Hyperion 0.3.1 or earlier derive selectors and topics
with Keccak-256. Their `Error(string)` reverts start with `0x08c379a0` and their
panics with `0xdf75fb3b` (`Panic(uint512)`, 0.3.1) or `0x4e487b71`
(`Panic(uint256)`, 0.2.0, which also read bare `uint` and `int` as 256 bits).
web3.js does not decode these, as go-qrl's `abi.UnpackRevert` does not; the unit
tests of `packages/web3-qrl-abi` hold vectors that check this.
