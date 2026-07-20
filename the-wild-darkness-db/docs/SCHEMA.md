# The Wild Darkness Database — Schema Reference

All data files live under `data/` as JSON arrays of objects, UTF-8 encoded,
2-space indentation, snake_case keys, English IDs, Thai + English display
names.

## Common fields (every entity)

```json
{
  "id": "",
  "name_en": "",
  "name_th": "",
  "description": "",
  "version": "",
  "source": [],
  "updated_at": ""
}
```

## Character (`characters.json`)

```json
{
  "id": "",
  "name_en": "",
  "name_th": "",
  "unlock_condition": "",
  "role": "",
  "stats": { "str": 0, "agi": 0, "int": 0, "sta": 0, "luck": 0 },
  "totem_slots": [],
  "passive_skills": [],
  "starting_items": [],
  "recommended_builds": [],
  "tips": []
}
```

## Totem (`totems.json`)

```json
{
  "id": "",
  "name_en": "",
  "name_th": "",
  "category": "",
  "rarity": "",
  "max_level": 0,
  "effect": "",
  "scaling": [],
  "recommended_classes": [],
  "notes": ""
}
```

## Magic (`magic.json`)

```json
{
  "id": "",
  "name_en": "",
  "name_th": "",
  "element": "",
  "mana_cost": 0,
  "cooldown": 0,
  "effect": "",
  "scaling": "",
  "craft_source": ""
}
```

## Weapon (`weapons.json`)

```json
{
  "id": "",
  "name_en": "",
  "name_th": "",
  "weapon_type": "",
  "tier": "",
  "attack": 0,
  "attack_speed": "",
  "durability": 0,
  "craft_recipe": [],
  "possible_options": [],
  "recommended_classes": []
}
```

## Food (`foods.json`)

```json
{
  "id": "",
  "name_en": "",
  "name_th": "",
  "ingredients": [],
  "satiety": 0,
  "hp": 0,
  "energy": 0,
  "buffs": [],
  "duration": ""
}
```

## Monster (`monsters.json`)

```json
{
  "id": "",
  "name_en": "",
  "name_th": "",
  "map": [],
  "biome": "",
  "drops": [],
  "weakness": [],
  "resistance": [],
  "notes": ""
}
```

## Boss (`bosses.json`)

```json
{
  "id": "",
  "name_en": "",
  "name_th": "",
  "location": "",
  "skills": [],
  "drops": [],
  "recommended_level": "",
  "strategy": ""
}
```

## Recipe (`recipes.json`)

```json
{
  "id": "",
  "result": "",
  "ingredients": [],
  "station": "",
  "unlock": ""
}
```

`armor.json`, `accessories.json`, `materials.json`, `maps.json`,
`buildings.json`, `quests.json`, and `items.json` are not covered by a
schema in the v1.0 spec. Each extends the common schema with the
fields actually confirmed from the wiki:

- **Building**: `category`, `craft_recipe`, `tools_required`,
  `required_technology`, `unlocked_technology`
- **Map**: `region_type`, `shorthand`, `climate`, `borders_standard`,
  `borders_difficult`, `entrances`, `facilities`, `creatures`
- **Quest**: `quest_type`, `objective`, `reward`, `trigger`
- **Item**: `item_type`, `craftable`, `craft_source`, `effect`

`weapons.json`, `armor.json`, `accessories.json`, `monsters.json`, and
`bosses.json` also carry a few extension fields beyond their documented
schema (e.g. `hit`/`required_strength` on weapons, `armor_type`/`slot`
on armor, `also_known_as`/`behavior` on bosses) — these mirror data
points the wiki actually exposes per item.

## Images

An `image_url` field (hotlinked to the official wiki's CDN, not a
locally-hosted file) has been added to `characters.json` for all 16
classes. It is **not yet populated for any other entity type** — with
1000+ items across the database, per-item image URLs require visiting
each item's own wiki page individually (there is no predictable
filename pattern to construct URLs from an item's name), so this is
being done incrementally rather than guessed or bulk-generated.
`images/*` folders in the project structure remain empty by design:
this project references the wiki's hosted images rather than
downloading and redistributing copyrighted game art.

## Data rules

- Never guess data. Use verified sources only.
- Unconfirmed fields must be `null`, not omitted.
- Every entity must carry a `source` array citing where the data came from.

## Versioning plan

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

Progress is tracked in [`data/changelog.json`](../data/changelog.json).
