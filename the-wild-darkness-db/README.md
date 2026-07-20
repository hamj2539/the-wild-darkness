# The Wild Darkness Database

A structured, version-controlled database of *The Wild Darkness* game data,
built for reuse across a website, app, Excel, PDF, and wiki.

## Status

**v1.0** — every file in the project structure has real, sourced
content from the official Fandom wiki:

| File | Count | Depth |
|---|---|---|
| `characters.json` | 16 classes | Fully verified |
| `totems.json` | 61 totems | Effect text verified; per-level scaling not published |
| `magic.json` | 21 spells | Fully verified (mana cost/cooldown not cleanly mappable) |
| `recipes.json` | 56 recipes | Fully verified |
| `foods.json` | 44 items | Ingredients verified; nutrition values not published |
| `weapons.json` | 134 weapons | Catalog for all; full stats verified for 9 samples |
| `armor.json` | 105 items | Catalog for all; full stats verified for 7 samples |
| `accessories.json` | 30 items | Catalog for all; full stats verified for 3 samples |
| `materials.json` | 80 materials | Fully verified |
| `buildings.json` | 191 structures | Full index; construction details verified for 3 samples |
| `monsters.json` | 91 creatures | Catalog for all; drops/map verified for 9 samples |
| `bosses.json` | 48 entries | Full index; behavior/strategy verified for 3 samples |
| `maps.json` | 51 regions | Full index; full detail verified for 2 samples |
| `quests.json` | 61 missions | Fully verified (community-sourced pool, not a fixed list) |
| `items.json` | 33 items | 20 potions fully verified; 13 misc items catalog-level |

"v1.0" here means every file has real, cited content — not that every
individual item is exhaustively verified. Items flagged catalog-level
in the table above have per-item notes in their JSON explaining what's
still unconfirmed (see [Data Rules](#data-rules)).

## Structure

```
data/        Source-of-truth JSON per entity type
images/      Asset folders per entity type
exports/     Generated excel/csv/pdf exports
docs/        Schema and process documentation
scripts/     Export/validation tooling
website/     Static site consuming data/
```

See [`docs/SCHEMA.md`](docs/SCHEMA.md) for full field definitions per entity,
and [`data/changelog.json`](data/changelog.json) for version history.

## Website

A static, searchable browser for the database lives in [`website/`](website).
It's plain HTML/CSS/JS with no build step or dependencies. All of
`data/*.json` is pre-bundled into [`website/data.js`](website/data.js) (a
plain `window.WD_DATA` object loaded via `<script>`), so the site needs
**no server and no internet connection** — copy the `website/` folder
to a phone (email, cable, cloud drive, whatever) and open `index.html`
directly in a mobile browser.

Whenever any `data/*.json` file changes, regenerate the bundle:

```
node scripts/build-data-js.js
```

For local development a tiny server is also available (not required for
normal use, just convenient if you want live-reload-style iteration):

```
node scripts/dev-server.js
```

Then open `http://localhost:8080/`.

## Coding rules

- UTF-8, 2-space indentation, JSON only, snake_case keys
- Stable, English IDs
- Display names provided in both Thai (`name_th`) and English (`name_en`)

## Data rules

- Never guess data — use only verifiable sources.
- Unconfirmed values must be `null`.
- Every record must cite its source in a `source` array.

## Versioning

| Version | Scope |
|---|---|
| v0.1 | Project structure |
| v0.2 | Characters + Totems |
| v0.3 | Magic |
| v0.4 | Food + Recipes |
| v0.5 | Weapons |
| v0.6 | Armor + Accessories |
| v0.7 | Materials + Buildings |
| v0.8 | Monsters + Bosses |
| v0.9 | Maps + Quests |
| v1.0 | Complete database |
