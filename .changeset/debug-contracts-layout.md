---
"@scaffold-ui/debug-contracts": patch
---

Fix two layout issues on narrow screens. The `Multiply by 1e18 (wei)` tooltip of `IntegerInput` is aligned to the right edge of its button (new `top-end` position of `Tooltip`), so it no longer reaches past the input and makes the page scroll sideways. A contract variable keeps the height of one line while its value loads, so the cards below no longer jump when the values arrive.
