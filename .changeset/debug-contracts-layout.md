---
"@scaffold-ui/debug-contracts": patch
---

Add `ContractSkeleton`, a loading placeholder sharing the layout of `Contract`, so the page barely shifts when the contract replaces it.

Fix three layout issues. The `Multiply by 1e18 (wei)` tooltip of `IntegerInput` and the `Wallet not connected or in the wrong network` tooltip of the `Send` button are aligned to the right edge of their buttons (new `top-end` and `bottom-end` positions of `Tooltip`), so they no longer make narrow screens scroll sideways. A contract variable keeps the height of one line while its value loads, so rows and cards below no longer jump when values arrive.
