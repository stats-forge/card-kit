# @stats-forge/card-kit

## 0.4.0

### 💥 Breaking changes

- Ask for an issue only at the `issuesUrl` a package passes `cardHandlerFor` ([#127](https://github.com/stats-forge/card-kit/pull/127) by [@marcalexiei](https://github.com/marcalexiei))

  `renderError` and `errorResult` take it too, in place of `renderError`'s `reportable`.

### 🐛 Fixes

- Keep the same space on every side of an error card's text, whatever lines it draws ([#127](https://github.com/stats-forge/card-kit/pull/127) by [@marcalexiei](https://github.com/marcalexiei))

- Ask for no issue on an `invalid_param` error card ([#127](https://github.com/stats-forge/card-kit/pull/127) by [@marcalexiei](https://github.com/marcalexiei))

## 0.3.1

### 👷 CI

- Release through npm staged publishing ([#121](https://github.com/stats-forge/card-kit/pull/121) by [@marcalexiei](https://github.com/marcalexiei))

## 0.3.0

### ✨ Features

- Add `fitWidth`, widening a card onto the width steps its content needs, and `CARD_STYLE`'s `section` and `faintestRank` ([#84](https://github.com/stats-forge/card-kit/pull/84) by [@marcalexiei](https://github.com/marcalexiei))

## 0.2.0

### 💥 Breaking changes

- Return every `kFormatter` count as a string ([#64](https://github.com/stats-forge/card-kit/pull/64) by [@marcalexiei](https://github.com/marcalexiei))

### 🐛 Fixes

- Refuse CSS text that would end its declaration, block or style element, whatever card writes it ([#71](https://github.com/stats-forge/card-kit/pull/71) by [@marcalexiei](https://github.com/marcalexiei))

- Draw the error card in the brand's font stack, and its measures from `CARD_STYLE` ([#62](https://github.com/stats-forge/card-kit/pull/62) by [@marcalexiei](https://github.com/marcalexiei))

- Write a fraction of a byte in bytes, which `formatBytes` refused as too large ([#63](https://github.com/stats-forge/card-kit/pull/63) by [@marcalexiei](https://github.com/marcalexiei))

- Refuse a dark color, or a title or icon color, that is not a hex ([#56](https://github.com/stats-forge/card-kit/pull/56) by [@marcalexiei](https://github.com/marcalexiei))

### ⚡️ Performance

- Score each ink `inkOn` weighs once, which re-scored both sides of every comparison ([#57](https://github.com/stats-forge/card-kit/pull/57) by [@marcalexiei](https://github.com/marcalexiei))

- Bind a locale table to a locale once, which rebuilt a function per key on every render ([#58](https://github.com/stats-forge/card-kit/pull/58) by [@marcalexiei](https://github.com/marcalexiei))

- Measure text without an array or a regex per character, and a card's title once ([#59](https://github.com/stats-forge/card-kit/pull/59) by [@marcalexiei](https://github.com/marcalexiei))

- Read a query string in one pass, which took time quadratic in its distinct params ([#54](https://github.com/stats-forge/card-kit/pull/54) by [@marcalexiei](https://github.com/marcalexiei))

### ♻️ Refactors

- Read the title, stat row, icon label and language measures from `CARD_STYLE`, and the band and glow from `HEAT_PAINT` ([#61](https://github.com/stats-forge/card-kit/pull/61) by [@marcalexiei](https://github.com/marcalexiei))

- Build the number and integer params from one helper, list an endpoint's identities once, and hand `cardHandlerFor` the handler itself ([#60](https://github.com/stats-forge/card-kit/pull/60) by [@marcalexiei](https://github.com/marcalexiei))

### 📝 Docs

- Say an unbundled host loads zod with the frame ([#68](https://github.com/stats-forge/card-kit/pull/68) by [@marcalexiei](https://github.com/marcalexiei))

## 0.1.2

### 🐛 Fixes

- Refuse a number too long to be finite, which reached the card as infinity ([#30](https://github.com/stats-forge/card-kit/pull/30) by [@marcalexiei](https://github.com/marcalexiei))

- Wrap a long word in time linear in its length ([#30](https://github.com/stats-forge/card-kit/pull/30) by [@marcalexiei](https://github.com/marcalexiei))

- Drop the control characters XML cannot carry, which left a card that drew one malformed ([#30](https://github.com/stats-forge/card-kit/pull/30) by [@marcalexiei](https://github.com/marcalexiei))

## 0.1.1

### 🐛 Fixes

- Resolve to the build under a consumer's `@stats/source` condition ([#10](https://github.com/stats-forge/card-kit/pull/10) by [@marcalexiei](https://github.com/marcalexiei))

- Ship the changelog, which the 0.1.0 tarball left out ([#8](https://github.com/stats-forge/card-kit/pull/8) by [@marcalexiei](https://github.com/marcalexiei))

## 0.1.0

### ✨ Features

- The frame, themes, locales, errors and query-string boundary the github-stats-forge cards are drawn with ([`2152295`](https://github.com/stats-forge/card-kit/commit/2152295e235b639e9f1995a8addd227e532cff08) by [@marcalexiei](https://github.com/marcalexiei))

### 🐛 Fixes

- Ship the changelog with the package ([#7](https://github.com/stats-forge/card-kit/pull/7) by [@marcalexiei](https://github.com/marcalexiei))
