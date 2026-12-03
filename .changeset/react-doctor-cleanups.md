---
"@scaffold-ui/components": patch
"@scaffold-ui/hooks": patch
"@scaffold-ui/debug-contracts": patch
---

`@scaffold-ui/components`: `AddressInput` clears the entered ENS name during render when `value` changes instead of in an effect, `EtherInput` no longer writes a ref during render, and the address copy button has an accessible name. No visual change.

`@scaffold-ui/hooks`: `useWatchBalance` reads the latest balance query key without listing it as an effect dependency, and `useFetchNativeCurrencyPrice` fetches the Uniswap pair reserves and tokens in parallel.

`@scaffold-ui/debug-contracts`: the transaction receipt header and the notification close control are now `<button>` elements, so they work from the keyboard. The changed-value highlight timer is cleaned up on unmount, `IntegerInput` derives its error state during render, write methods are keyed by function signature, and icon-only buttons have accessible names. No visual change.
