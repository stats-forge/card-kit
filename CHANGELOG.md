# @stats-forge/card-kit

## 0.3.0

### Minor Changes

- [#84](https://github.com/stats-forge/card-kit/pull/84) [`d966aa5`](https://github.com/stats-forge/card-kit/commit/d966aa5ffa91554c9d5066c5d456b0b29158723b) - feat: add `fitWidth`, widening a card onto the width steps its content needs, and `CARD_STYLE`'s `section` and `faintestRank`

## 0.2.0

### Minor Changes

- [#64](https://github.com/stats-forge/card-kit/pull/64) [`55690d5`](https://github.com/stats-forge/card-kit/commit/55690d50b4b7cb1bff2573cc4849a27b8a91659f) - refactor!: return every `kFormatter` count as a string

### Patch Changes

- [#68](https://github.com/stats-forge/card-kit/pull/68) [`0224eb1`](https://github.com/stats-forge/card-kit/commit/0224eb1e752d2ef2bcd4ad8c28b049289b1417b1) - docs: say an unbundled host loads zod with the frame

- [#61](https://github.com/stats-forge/card-kit/pull/61) [`9af6863`](https://github.com/stats-forge/card-kit/commit/9af68634c5163fc4e1ea313fd598c8c38894c00e) - refactor: read the title, stat row, icon label and language measures from `CARD_STYLE`, and the band and glow from `HEAT_PAINT`

- [#71](https://github.com/stats-forge/card-kit/pull/71) [`7a08ead`](https://github.com/stats-forge/card-kit/commit/7a08eadb1baba4a55235e3b8763398fb75641bfa) - fix: refuse CSS text that would end its declaration, block or style element, whatever card writes it

- [#62](https://github.com/stats-forge/card-kit/pull/62) [`5c02d4d`](https://github.com/stats-forge/card-kit/commit/5c02d4ddc77f27f02f089398f4eb96e5aa612b4f) - fix: draw the error card in the brand's font stack, and its measures from `CARD_STYLE`

- [#63](https://github.com/stats-forge/card-kit/pull/63) [`579323a`](https://github.com/stats-forge/card-kit/commit/579323aa25584da06a245229f6a0f95a9237a8d3) - fix: write a fraction of a byte in bytes, which `formatBytes` refused as too large

- [#57](https://github.com/stats-forge/card-kit/pull/57) [`9442337`](https://github.com/stats-forge/card-kit/commit/94423379b5b5418e48ffd908717d6fe9fef86cfb) - perf: score each ink `inkOn` weighs once, which re-scored both sides of every comparison

- [#58](https://github.com/stats-forge/card-kit/pull/58) [`fa15e11`](https://github.com/stats-forge/card-kit/commit/fa15e116e96cb64aa42224ecb26625b8b6696dfc) - perf: bind a locale table to a locale once, which rebuilt a function per key on every render

- [#59](https://github.com/stats-forge/card-kit/pull/59) [`f5a3161`](https://github.com/stats-forge/card-kit/commit/f5a316109607c433b7c46eafb6d931d8a7bd969f) - perf: measure text without an array or a regex per character, and a card's title once

- [#60](https://github.com/stats-forge/card-kit/pull/60) [`0c4910d`](https://github.com/stats-forge/card-kit/commit/0c4910dc97f8a6690a4d2b9e25081f51c30b1058) - refactor: build the number and integer params from one helper, list an endpoint's identities once, and hand `cardHandlerFor` the handler itself

- [#54](https://github.com/stats-forge/card-kit/pull/54) [`1a3811e`](https://github.com/stats-forge/card-kit/commit/1a3811e31a36a1466ca2ed1b4b9dfd6d30592699) - perf: read a query string in one pass, which took time quadratic in its distinct params

- [#56](https://github.com/stats-forge/card-kit/pull/56) [`561302e`](https://github.com/stats-forge/card-kit/commit/561302efbb66440ec51f16fc2c70ef6fa2304c24) - fix: refuse a dark color, or a title or icon color, that is not a hex

## 0.1.2

### Patch Changes

- [#30](https://github.com/stats-forge/card-kit/pull/30) [`ec5d0fd`](https://github.com/stats-forge/card-kit/commit/ec5d0fdbcd2dc71169fadf129c41f9c42c6f41d1) - fix: refuse a number too long to be finite, which reached the card as infinity

- [#30](https://github.com/stats-forge/card-kit/pull/30) [`ec5d0fd`](https://github.com/stats-forge/card-kit/commit/ec5d0fdbcd2dc71169fadf129c41f9c42c6f41d1) - fix: wrap a long word in time linear in its length

- [#30](https://github.com/stats-forge/card-kit/pull/30) [`ec5d0fd`](https://github.com/stats-forge/card-kit/commit/ec5d0fdbcd2dc71169fadf129c41f9c42c6f41d1) - fix: drop the control characters XML cannot carry, which left a card that drew one malformed

## 0.1.1

### Patch Changes

- [#10](https://github.com/stats-forge/card-kit/pull/10) [`de5b9f6`](https://github.com/stats-forge/card-kit/commit/de5b9f62f2312d44d1c9cb53dbe1ad295fed4722) - fix: resolve to the build under a consumer's `@stats/source` condition

- [#8](https://github.com/stats-forge/card-kit/pull/8) [`8cb1f9d`](https://github.com/stats-forge/card-kit/commit/8cb1f9d02d50561ecbe008a9e961ddb9322bcd1c) - fix: ship the changelog, which the 0.1.0 tarball left out

## 0.1.0

### Minor Changes

- [`2152295`](https://github.com/stats-forge/card-kit/commit/2152295e235b639e9f1995a8addd227e532cff08) - feat: the frame, themes, locales, errors and query-string boundary the github-stats-forge cards are drawn with

### Patch Changes

- [#7](https://github.com/stats-forge/card-kit/pull/7) [`0c56101`](https://github.com/stats-forge/card-kit/commit/0c56101cc4baa78ff00817bca5071274e4df041b) - fix: ship the changelog with the package
