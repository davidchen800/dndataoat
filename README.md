# A Tail as Old as Time — Party Codex

The players' site: every unique item the party holds (filter by character) and the plot points and revelations of each session.
Live at https://davidchen800.github.io/dndataoat/

## Updating after a session
1. Edit `data.js`: add items to `items` and a new entry to `sessions`; bump `updated`.
2. Put item art in `img/items/<id>.jpg` (square, ~900 px).
3. Commit and push. GitHub Pages republishes in a minute or two.

**Player-facing only.** Nothing in this repo may spoil a secret — the repo is public.

`card.html#<id>` renders a single item as a printable 750×1170 card (screenshot at 2× for a 1500×2340 PNG).
`intro.html` is the original player intro page.
