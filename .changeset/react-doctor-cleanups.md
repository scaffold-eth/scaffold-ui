---
"@scaffold-ui/components": patch
"@scaffold-ui/hooks": patch
"@scaffold-ui/debug-contracts": patch
---

`@scaffold-ui/components`: `AddressInput` clears the entered ENS name during render when `value` changes instead of in an effect, `EtherInput` no longer writes a ref during render, and the address copy button has an accessible name. No visual change.

`@scaffold-ui/hooks`: `useWatchBalance` reads the latest balance query key without listing it as an effect dependency, and `useFetchNativeCurrencyPrice` fetches the Uniswap pair reserves and tokens in parallel.

`@scaffold-ui/debug-contracts`: the transaction receipt header and the notification close control are now `<button>` elements, so they work from the keyboard, and the close control removes the toast the same way for mouse and keyboard. The changed-value highlight timer is cleaned up on unmount, and each change stays highlighted for the full animation time instead of being cut short by an earlier timer. `IntegerInput` derives its error state during render, so an invalid initial value shows the error from the first paint. Write method forms are keyed by contract address and function signature, so a form no longer keeps its arguments when `Contract` switches to another contract. Icon-only buttons have accessible names. No visual change.
