# @scaffold-ui/debug-contracts

## 0.1.12

### Patch Changes

- 810999c: Add `ContractSkeleton`, a loading placeholder sharing the layout of `Contract`, so the page barely shifts when the contract replaces it.

  Fix three layout issues. The `Multiply by 1e18 (wei)` tooltip of `IntegerInput` and the `Wallet not connected or in the wrong network` tooltip of the `Send` button are aligned to the right edge of their buttons (new `top-end` and `bottom-end` positions of `Tooltip`), so they no longer make narrow screens scroll sideways. A contract variable keeps the height of one line while its value loads, so rows and cards below no longer jump when values arrive.

- b43d6fd: Mark `Contract` and `IntegerInput` as client components (`"use client"`). Both call React hooks, so importing them into a React Server Component (Next.js App Router, Vocs v2) previously threw at render. The components package already marks its interactive components this way; this brings debug-contracts in line.
- a54075d: Fix ESM output: add file extensions to relative imports so packages load in Node without a bundler and keep types under `nodenext`
- Updated dependencies [a54075d]
  - @scaffold-ui/components@0.1.13

## 0.1.11

### Patch Changes

- 4945a7f: Ui redesign remove rounded corners
- Updated dependencies [4945a7f]
  - @scaffold-ui/components@0.1.12

## 0.1.10

### Patch Changes

- Updated dependencies [1e44ea6]
  - @scaffold-ui/components@0.1.11

## 0.1.9

### Patch Changes

- e2861ab: Fix wrong block explorer links in Contract and local chain fallback
- Updated dependencies [e2861ab]
  - @scaffold-ui/components@0.1.10
  - @scaffold-ui/hooks@0.1.8

## 0.1.8

### Patch Changes

- Updated dependencies [b62e94c]
  - @scaffold-ui/hooks@0.1.7
  - @scaffold-ui/components@0.1.9

## 0.1.7

### Patch Changes

- f91079a: expose contract inputs
- 5b6f98e: up react and next
- Updated dependencies [5b6f98e]
  - @scaffold-ui/components@0.1.8
  - @scaffold-ui/hooks@0.1.6

## 0.1.6

### Patch Changes

- Updated dependencies [20f846e]
  - @scaffold-ui/components@0.1.7

## 0.1.5

### Patch Changes

- 5a3a506: update peerDeps
- Updated dependencies [d9590fe]
- Updated dependencies [5a3a506]
- Updated dependencies [6582fcd]
  - @scaffold-ui/components@0.1.6
  - @scaffold-ui/hooks@0.1.5

## 0.1.4

### Patch Changes

- Updated dependencies [5e23fdf]
  - @scaffold-ui/hooks@0.1.4
  - @scaffold-ui/components@0.1.5

## 0.1.3

### Patch Changes

- Updated dependencies [c805b7e]
  - @scaffold-ui/hooks@0.1.3
  - @scaffold-ui/components@0.1.4

## 0.1.2

### Patch Changes

- d2504c6: (debug-contracts): make the hardhat/anvil chain name neutral
- Updated dependencies [d2504c6]
  - @scaffold-ui/components@0.1.3

## 0.1.1

### Patch Changes

- b884a95: Intial version
- b884a95: use react context for chainId, chain and blockExplorerAddress to avoid prop drilling
- b884a95: ui polish to debug component
- b884a95: UI polish
- Updated dependencies [b884a95]
- Updated dependencies [b884a95]
- Updated dependencies [b884a95]
- Updated dependencies [b884a95]
- Updated dependencies [b884a95]
- Updated dependencies [b884a95]
- Updated dependencies [b884a95]
- Updated dependencies [b884a95]
- Updated dependencies [b884a95]
  - @scaffold-ui/components@0.1.2
  - @scaffold-ui/hooks@0.1.2

## 0.1.1-rc.4

### Patch Changes

- 8a1385f: use react context for chainId, chain and blockExplorerAddress to avoid prop drilling
- Updated dependencies [8a1385f]
  - @scaffold-ui/components@0.1.2-rc.5

## 0.1.1-rc.3

### Patch Changes

- 5e5778b: ui polish to debug component
- Updated dependencies [5e5778b]
- Updated dependencies [5e5778b]
- Updated dependencies [5e5778b]
  - @scaffold-ui/components@0.1.2-rc.4
  - @scaffold-ui/hooks@0.1.2-rc.1

## 0.1.1-rc.2

### Patch Changes

- bd0d241: UI polish
- Updated dependencies [bd0d241]
  - @scaffold-ui/components@0.1.2-rc.3

## 0.1.1-rc.1

### Patch Changes

- Updated dependencies [211c108]
  - @scaffold-ui/components@0.1.2-rc.2

## 0.1.1-rc.0

### Patch Changes

- 58922df: Intial version
- Updated dependencies [b3da6fe]
  - @scaffold-ui/components@0.1.2-rc.1
