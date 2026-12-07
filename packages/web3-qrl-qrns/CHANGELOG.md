# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### PR review corrections

- `Registry.getOwner` and `QRNS.getOwner` return an `Address` and reject a reply that is not an address. An unowned name returns the zero address.
- `Resolver.setAddress` rejects a malformed address with `InvalidAddressError` before any request.

### Pass 8 audit corrections

- Reject null/undefined names with InvalidStringError; only an empty string selects the root node.

### Added

- Added `getText(name, key)`, `getName(address)` with forward verification, and `setAddress(name, address, txConfig)`.

### Changed

- **Breaking:** `getPubkey` returns `{ publicKey, descriptor }` for ML-DSA-87 instead of `{ x, y }`; `PubkeyChanged` uses the same new fields.
- **Breaking:** Resolver and registry calls use Keccak-512 function selectors, following Hyperion 0.4.0 (commit `0d9926a6`) and go-qrl (commit `ae7ac66`). `interfaceIds` hold the ids a resolver compiled by such a Hyperion reports through `supportsInterface` (`0x7714d97b` for `addr(bytes32)`, `0x1295d416` for `addr(bytes32,uint256)`, `0x0119ae68` for `name(bytes32)`, `0x880797b4` for `ABI(bytes32,uint256)`, `0xc5e91046` for `pubkey(bytes32)`, `0xf457c9ba` for `text(bytes32,string)` and `0x10cb9795` for `contenthash(bytes32)`), and `supportsInterface` derives the id of a signature with Keccak-512. A registry or resolver compiled by Hyperion 0.3.1 or earlier does not answer. `namehash` is unchanged.
- **Breaking:** Removed the unverified fixture address from `registryAddresses.main`. Configure a deployed registry through the constructor or `registryAddress`. Unconfigured queries fail before a contract call; `checkNetwork()` rejects networks without a verified deployment unless a custom registry is configured.
- `normalize` and `namehash` remain available from the package root.

### Removed

- **Breaking:** Removed the `normalizeWithSource` export. Use `normalize(name)` for the normalized name; the source-tracking result is no longer provided.

### Fixed

- For coin type 60, `getAddress` uses `addr(bytes32)`, returns a checksummed Q address, and rejects zero or malformed addresses. Other coin types retain raw address bytes from `addr(bytes32,uint256)`.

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
