---
title: Colours, light and dark
summary: The handful of colour variables, how dark mode swaps them, and how one variable, --zc, colours the whole zone.
shots: 390-light-6-sample-z1 390-dark-6-sample-z1 884-light-6-sample-z1
---
The styles are ten files in `src/css/`, one per part of the page, joined in number order. Every colour comes from a few **custom properties** set at the top of [[src/css/0010-base.css]]:

| Variable | Light | Dark | Used for |
|---|---|---|---|
| `--bg` | warm off-white `#f6f3ee` | near black `#1b1a18` | the page |
| `--card` | `#fffdf9` | `#25231f` | cards, the tab bar, the settings sheet |
| `--ink` | `#2b2a27` | `#f1ece4` | text |
| `--muted` | `#7a756c` | `#a39d92` | dates, counts, ticked chores |
| `--line` | `#e7e1d6` | `#3a3731` | borders, empty boxes, bar tracks |
| `--brand` | green `#2f6f5e` | (same) | the Today and This week bars |
| `--zc` | the open zone's colour | (same) | banner, list bars, ticked boxes, badge, Add button |

## Dark mode

There's no dark-mode switch in the app. It follows the phone: `@media (prefers-color-scheme: dark)` gives the first five variables their night values, and everything else follows because it's written in terms of them. `--brand` and the zone colours stay the same in both, which works because the banner's text is white on them either way.

!shot 390-dark-6-sample-z1 | Kitchen in dark mode

## One variable for the zone

[[render]] sets `--zc` on the page to the open zone's colour every time it draws:

```js
document.documentElement.style.setProperty('--zc', z.color);
```

Every rule that should follow the zone uses `var(--zc)`: the banner ([[src/css/0040-zone-head.css]]), each list's bar and **All done** badge ([[src/css/0050-list.css]]), the ticked and half-ticked boxes and the Add button ([[src/css/0060-chores.css]]). Switching tabs recolours all of them at once, with no class names to swap.

## Layout

One centred column, at most 640 pixels wide, so the unfolded phone shows the same layout with margins either side. Padding uses `env(safe-area-inset-…)` to stay clear of the iPhone's notch and home bar. The tab bar is fixed to the bottom of the screen; the column has 96 pixels of extra space at the bottom so the last chore isn't hidden under it.

!shot 884-light-6-sample-z1 | Unfolded: the same column, centred

## Small touches

- A box's check mark is always in the page, but invisible and shrunk to 60%; ticking a chore fades and grows it in over 0.15 s.
- A half-done group's box gets a short dash, drawn with `::after`, in the zone's colour.
- Ticked chores turn grey and get a line through.
- The pop-up message rises 20 pixels as it fades in.
- Tapped rows flash a light grey (`:active`), and the phone's own blue tap highlight is turned off.
