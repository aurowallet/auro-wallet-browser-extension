# Changelog

All notable changes to this project will be documented in this file.
## [2.6.0]
### Enhancements
- Add NFT tab to the wallet asset list
- Enhance NFT list and detail pages with grouped holdings, collection information, and metadata attributes
- Add NFT transfer preparation and confirmation pages with web-based transaction building
- Share Token and NFT zkApp signing, broadcasting, and transaction status tracking, including Ledger signing
- Load Devnet NFTs by wallet address and show verified holdings as each batch completes
- Show cached NFTs by account and network while refreshing in the background
- Show an empty state when the wallet has no NFTs and keep verified NFTs visible if a later request fails
- Reuse the same empty state across Address Book, App Connections, and Credentials

### Fixes
- Truncate long NFT detail titles to avoid layout overflow

## [2.5.6]
### Enhancements
- Add a Buy action to MINA details
- Rename the MINA detail Staking action
- Update HomePage UI
- Upgrade i18next, React Router, node-forge, and webpack
- Remove the unused Babel module resolver plugin

### Fixes
- Reject encrypted DApp build data with invalid AES-CBC padding before parsing the decrypted content

## [2.5.5]
### Enhancements
- Upgrade o1js to 3.1.0
- Upgrade mina-attestations to 0.6.0
- Update WalletPage UI
- Add a Get MINA entry

### Fixes
- Update dependencies to address security advisories
- Fix scalar and array credential display
- Apply Auto-Lock settings immediately, including Never
- Clear Auto-Lock timers when locking the wallet
- Lock before storage cleanup and preserve cleanup on UI errors
- Fill the home token loading area with a white background while retaining gray space below short loaded lists

## [2.5.4]
### Enhancements
- Store completed transaction history in the V3 cache only
- Update pending transaction cache
- Upgrade LedgerJS and Mina Ledger packages and add DMK WebHID transport support
- Add Legacy/DMK Ledger mode selection in Preferences
- Refactor Ledger connection and session management with transport diagnostics

### Fixes
- Clear outstanding transaction refresh retries when the active account, network, or node changes
- Improve Ledger device discovery, permission handling, and transport state synchronization

## [2.5.3]
### Enhancements
- Add Ledger zkApp transaction signing, broadcasting, and sign-only responses
- Enable Ledger token transfers on supported networks
- Add zkApp-aware Ledger confirmation content, Blind signing reminders, and transaction status tracking
- Support Ledger transaction speed-up and cancel for payment, delegation, and zkApp transactions
- Improve Ledger connection, device-state, and error handling
- Improve Ledger signing reliability and payment signature compatibility
- Improve Ledger confirmation recovery and waiting-state accuracy
- Add an optional draggable Ledger status diagnostic widget controlled from Dev Page
- Keep zkApp `validUntil` when preparing software signing requests
- Remove Zeko networks from the default network list
- Set the default slot duration display to 1.5 minutes
- Upgrade router and build dependencies, refresh transitive packages, and remove obsolete resolutions/overrides to address security advisories
- Upgrade `@zondax/ledger-mina-js` to 0.2.0 and add `@zondax/ledger-js`
- Upgrade `o1js` to 3.0.0 for presentation compatibility
- Isolate block, delegation, and token asset caches by network and account with V2 storage keys
- Prevent stale Mainnet staking data from appearing on non-Mainnet networks and route non-Mainnet staking directly to manual validator input
- Calculate Epoch duration from node slot configuration

### Fixes
- Handle zkApp transaction responses when refreshing transaction history
- Consolidate Ledger signing loading and connection checks, prevent duplicate prompts, and clear state on manual close

## [2.5.2]
### Enhancements
- Refresh Browserslist compatibility data and align webpack performance thresholds with current production bundle sizes
- Remove obsolete JavaScript o1js utility shims and align Firefox o1js utility checks with TypeScript sources
- Add shared transaction history cache key handling and regression coverage for transaction speed-up eligibility
- Upgrade mina-signer to 4.1.0
- Add zkApp signer era detection for Berkeley and Mesa transaction formats
- Rename zkApp transaction status polling type from Berkeley-QA to ZKAPP_TX
- Update network node editor UI
- Update account and wallet Rename placeholders
- Update Ledger supported actions
- Resolve Yarn audit findings by upgrading axios, react-router-dom, @babel/core, babel-loader, jest, and jest-environment-jsdom

### Fixes
- Pin transitive ws, js-yaml, and form-data dependencies to patched versions through yarn.lock/resolutions
- Remove the broad minimatch resolution and allow compatible minimatch versions per dependency range
- Migrate TypeScript and JavaScript path alias configuration away from the deprecated baseUrl option
- Ensure token detail pages only show speed-up for the lowest nonce pending transaction across the current account and network
- Isolate cached transaction history by network and harden token detail history refresh against stale requests and corrupted cache data
- Reject token build commands with unsupported or mixed Berkeley/Mesa zkApp state lengths

## [2.5.1]
### Enhancements
- Upgrade @aurowallet/mina-provider
- Update hover style on Welcome, Wallet, and NetworkItem pages
- Add duplicate account detection with wallet group name and display name
- Add DuplicateAccountTipContent component with navigable Wallet Management link
- Enforce V3 vault upgrade for addHDNewAccount, addImportAccount, and addLedgerAccount
- Update Ledger modal title
- Refactor layout system into `LayoutShell` with centralized lock listener
- Add inline lock overlay for DApp notification pages
- Add lock status check and button disable on DApp confirm and connect
- Restrict advance fee/nonce inputs to numeric only
- Simplify Ledger page layout and clean up unused styles
- Upgrade axios (1.16.0), node-forge (1.4.0), uuid (11.1.1), styled-components (6.4.1) to fix security
- Display dynamic slot duration in Speed Up modal based on daemon status per network
- Add `formatSlotDuration` utility and `nMinutes` i18n keys
- Introduce `LockGate` lock flow and remove route-based `/lock_page`
- Add popup router fallback `* -> /`
- Refine approve/request lifecycle (`DAPP_ACTION_CANCEL_APPROVE`, `requestAccounts` startup cleanup)
- Normalize DApp/content-script error response format
- Improve TypeScript typing in shared UI/debug components
- Add Support for Zeko mainnet
- Improve offscreen keep-alive stability and duplicate document guard
- Improve sandbox messaging stability with handshake refresh and iframe source isolation
- Optimize SignTransaction pending queue synchronization
- Centralize Zeko fee parsing and polling with shared `useZekoFee` and fee utilities
- Refresh Zeko token transaction history after balance changes

### Fixes
- Resolve stale data and nonce issues after account/network switching
- Clean up concurrent requests and timers in TokenDetail and transaction pages
- Add silent refresh on same-network node switch
- Correct new token badge count to only count hidden unseen tokens
- Mark tokens as showed on manage interaction
- Isolate multi-account localStorage for token config, showed tokens and cached assets
- Centralize duplicate address check into _checkDuplicateInVault with rich error details
- Remove legacy V1 add-account code paths in favor of upgrade-first strategy
- Duplicate detection in addAccountToKeyring and addHDKeyring returns existingAccount
- Add missing i18n keys: notHDKeyring, noHDKeyring
- Modal, overlay, and Toast sizing/positioning in popup and tab modes
- Lock page and PopupModal dimensions for proper layout containment
- Prevent approve listener from consuming unrelated popup runtime messages
- Sync lock state on app boot for locked wallets
- Hide ZK approve/sign/token overlays while wallet is locked
- Normalize unsupported-method error return path
- Improve signing flow stability with sign action propagation, keep-alive handling, and empty-queue close behavior
- Improve edge-case handling for empty-body zk fee parsing and sandbox origin checks
- Ensure Zeko transactions use the network fee with the default 10% buffer as the minimum fee
- Restrict Ledger transaction signing only on Zeko Mainnet while keeping other networks available
- Fix Token Build validation for new custom token accounts and reject mismatched `isNewAccount` data
- Preserve Ledger error messages in staking transfer failures



## [2.5.0]
### Enhancements
- Support multi-wallet
- Support TypeScript
- Firefox build scripts
- Debug scripts
- Ledger connect
- Migrate vault from legacy array format to keyring-based structure
- Update Babel config and dependencies
- Upgrade libsodium-wrappers to libsodium-wrappers-sumo
- Upgrade obs-store to zustand
- Upgrade bs58check to @scure/base
- Upgrade node-forge to v1.3.3
- Upgrade gulp, gulp-zip to jszip
- Upgrade react-idle-timer, react-circular-progressbar, axios, copy-webpack-plugin, mocha, sass, sass-loader, webpack-cli, @reduxjs/toolkit, sinon, i18next, react, react-dom, react-i18next, react-redux, react-router-dom
- Remove react-scripts, web-ext, url-loader, crypto-browserify, html-webpack-plugin, redux, react-helmet, valid-url
- Add resolutions: cross-spawn (for webpack-cli), base-x (for bs58check)
- Add test cases to APIService & DAppService
- Add new account token activation prompt
- Update Auto-Lock to Security page
- Update CSS/SCSS to styled-components
- Continuous transfers
- Upgrade network fee config
- Update API for staking APR
- Upgrade SVG component to image
- Update password to "CryptoKey + vaultSalt"
- PopupMonitor messages
- Update Advanced UI
- Update deletion tip
- Update toast config
- Update Ledger loading UI
- Remove unused CreatePassword
- Refactor mnemonic wallet creation flow
- Update Zeko GraphQL queries
- Update transaction history fetching
- Optimize popup management
- Refresh account on ApprovePage before connection
- Strengthen DApp security verification
- Restrict `SvgIcon` to extension-local SVG resources only
- Replace insecure UUID fallback with `uuid`
- Update token build transaction validation
- Remove Firefox 'unsafe-eval'
- Add runtime debug logging toggle
- Update UUID of addTokenBuildList
- Add ID check to internalMessageListener
- Add zkApp sensitive update warnings for permissions, delegate, verification key, timing, voting, and zkApp URI
- Add test cases for zkApp default permissions and risky permission rendering
- Add loading skeleton for Account Management page
- Improve transaction precision

### Fixes
- E-notation of SendPage
- Ledger error message
- Transaction history
- Transient props
- Popup duplication caused by incomplete tab loading
- getZkAppPendingTx fallback
- Fix state reset update
- Presentation request loading state
- SignTransaction tab flex/scroll rendering
- Fix SignTransaction content flex layout to apply only for zkApp transactions
- Fix stale token assets after switching networks

## [2.4.5]
### Enhancements
- Update delegation UI
- Firefox build scripts

## [2.4.4]
### Enhancements
- Token asset request error

### Fixes

## [2.4.3]
### Enhancements
- Upgrade the ledger to support non-zero transfer.
- Support ledger sign message
- Update `mina-ledger-js` to `@zondax/ledger-mina-js`

### Fixes
- Update default display symbol for transaction records to "sent"


## [2.4.2]
### Enhancements
- Add firefox check
- Upgrade mina-signer to v3.1.0.
- Add Non-feePayer sign

## [2.4.1]
### Enhancements
- Update Zeko transaction fee


## [2.4.0]

### Enhancements
- Credentials icon
- Add support for revoke permissions
- Add permission `tabs` to fix [#50](https://github.com/aurowallet/auro-wallet-browser-extension/issues/50)
- Update `extensionizer` to `webextension-polyfill`
- Update Zeko network icon
- Update transaction request
- Add test cases to utils
- Update dependencies (bip32, bip39, buffer, react-scripts, etc.).
- Add DevPage

### Fixes

- Remove storybook
- Legder confirm button UI
- Hide the staking entry of non-Mina network
- Default node issue after delete custom network
- Ledger index input issue
- Add new account triggers accountsChanged
- Signature dialog UI
- Refresh after delete a node

## [2.3.3]

### Fixes

- Transaction time format

## [2.3.2]

### Enhancements

- Token detail page UI
- Transaction time format
- Transaction detail page item sorting
- zkApp to address conversion
- Add zkApp wallet info
- Add `isTrusted` verification
- Add `paymentId` to transactions
- Add support for credentials
- Auto-lock UI

### Fixes

- Popup issue
- Small-amount token transfer
- Ledger name

## [2.3.1]

- Enhancements
  - Support import 24 words mnemonics
  - Update networkID of testnet

## [2.3.0]

- Enhancements
  - Add token support
  - Add support for Zeko testnet
  - Upgrade request config
  - Remove support for Berkeley network
  - Update lock icon
  - zkApp fee recommendation
  - zkApp recommend nonce

## [2.2.17]

- Enhancements
  - Upgrade network config
  - Transaction history
  - Icon lock status
- Fixed
  - zkApp recommend fee

## [2.2.16]

- Enhancements
  - Add code-spell check.
  - Upgrade mina-signer to v3.0.7.
  - Add support to return signed zk.

## [2.2.15]

- Enhancements
  - Upgrade mina-signer to v3.0.6.
  - Upgrade parts of devDependencies versions to be compatible with Node.js v20.
  - Add zkApp transaction history to devnet.

## [2.2.14]

- Enhancements
  - Network Management
  - Account Management
  - Create & Restore process
  - Windows UI
  - zkApp approve
  - zkApp fee
- Fixed
  - Setting popup UI
  - Ledger UI
  - TxList delegation show address

## [2.2.13]

- Upgrade mina-signer to 3.0.0
- Update some i18n
- Add Russian language support
- Merge pull request [#21](https://github.com/aurowallet/auro-wallet-browser-extension/pull/21)

## [2.2.12]

- Fix account init
- Update aboutPage

## [2.2.11]

- Enhanced security process for wallet create and restore
- Added Ukrainian language support
- Optimized loading
- Updated zkApp user interface (UI):
- Fixed Origin mismatch issue
- Fixed onMessage errors during lock

## [2.2.10]

- Fix zkTx show status
- UI enhancements
- add language:Turkish

## [2.2.9]

- Logo enhancements
- Update tx history source
- UI enhancements
- Fix zkApp switch chain refresh issue

## [2.2.8]

- Deprecated legacy method
- UI enhancements

## [2.2.7]

- New features:
  - Add advance in cancel tx
  - Add zkApp multiple transactions at the same time
  - Add zkApp switch chain
  - Add zkApp add chain
  - Add zkApp sign json messgae
  - Add nullifier support
  - Add zk-commond parse
- Network config enhancements

## [2.2.6]

- Add support for Testworld2.0 network

## [2.2.5]

- Add transaction speed-up and cancel
- Ledger enhancements

## [2.2.4]

- Upgrade mina-signer to 2.1.1
- Add internal transfer
- Bug fixes

## [2.2.3]

- Firefox manifest version to V2
- Staking page optimization under unknown network

## [2.2.2]

- Upgrade mina-provider to 0.2.1
- Recover Auto Lock feature
- Bug fixes

## [2.2.1]

- Add scam-address match
- Ledger enhancements
- UI enhancements
- Bug fixes

## [2.2.0]

- Upgrade to manifest v3
- Upgrade mina-provider to 0.2.0
- Bug fixes

## [2.1.10]

- Staking UI enhancements
- Bug fixes

## [2.1.9]

- Upgrade mina-signer to 2.0.3

## [2.1.8]

- Upgrade mina-provider to 0.1.7
- Ledger enhancements

## [2.1.7]

- Upgrade mina-provider to 0.1.6

## [2.1.6]

- Upgrade mina-signer to 2.0.2
- Bug fixes

## [2.1.5]

- Optimize Ledger UX

## [2.1.4]

- Upgrade mina-signer to v1.7.0
- Upgrade webpack to v5
- Bug fix

## [2.1.3]

- Add transaction memo parse
- Update some i18n
- Fix some ui (contains windows ui)

## [2.1.2]

- Upgrade mina-signer to v1.6.0
- Add support for Berkeley network

## [2.1.1]

- Update transaction history provider
- Update delegation detail provider

## [2.1.0]

- New UI
- New features:
  - Add popup window
  - Add Auto-lock
  - Add Connect DApp List

## [2.0.6]

- fix (ledger): signing not working on testnet
- fix change password failed when have ledger account

## [2.0.5]

- fix DApp default icon
- change DApp message request page title
- fix address-book
- update auro-web3-provider to @aurowallet/mina-provider
- add gql params type
- update build production scripts
- update the page display logic of network control
- update mina-signer init params to mainnet
- update signMessage params name to message
- fix update the current network url not timely problem

## [2.0.4]

- Re-encode raw signature to fix ledger transation signature (https://github.com/jspada/ledger-app-mina/pull/22)
- fix no-balance account tip

## [2.0.3]

### Fixed

- add old version network default-name [`Unknown`]
- add ledger transaction tip when waiting sign in ledger
- fix send default button status
- fix networkPage delete button

## [2.0.2]

### Changed

- change permission `tabs` to `activeTab`

## [2.0.1]

### Added

- Support Dapp
- Support Devnet
- Improve user experience and features optimization:
- Add `All` feature when sending, change the default explorer, transaction fees and other humanized tips.
- Deprecated import watch account(Forced).

### Fixed

- Bug fix
