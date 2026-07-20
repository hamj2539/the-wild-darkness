# The Wild Darkness Database

A structured, version-controlled database of *The Wild Darkness* game data,
built for reuse across a website, app, Excel, PDF, and wiki.

## Status

Currently at **v0.9** — `characters.json` (16 classes), `totems.json`
(61 totems), `magic.json` (21 spells), `recipes.json` (56 recipes),
`foods.json` (44 items), `weapons.json` (134 weapons), `armor.json`
(105 items), `accessories.json` (30 items), `materials.json`
(80 materials), `buildings.json` (191 structures), `monsters.json`
(91 creatures), `bosses.json` (48 boss entries), `maps.json`
(51 regions), and `quests.json` (61 missions) are populated from the
official Fandom wiki, catalog-level for all items with fully verified
stats for a sample per category. Only `items.json` remains empty ahead
of v1.0 (see [Data Rules](#data-rules)).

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
