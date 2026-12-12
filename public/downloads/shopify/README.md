# Game facts for Shopify

Guildframe · Version 1.0 · Free to use and adapt in your stores.

This is a product section for an existing Shopify theme with a JSON product template. It uses the theme’s fonts and colors. It has no scripts, account signup, tracking, app dependencies or checkout logic. All labels are in English. It displays product level facts, so use separate products or templates when variants need different compatibility or dates.

## Install in a duplicate theme

1. In Online Store → Themes, duplicate your current theme. Preview changes on this copy.
2. On the copy, choose Edit code. Under Sections create `guildframe-game-facts.liquid` and paste the entire downloaded file. Replace any placeholder code in that new file only. Save.
3. In Settings → Custom data → Products, add any product metafield definitions you need from the table below. Use the exact namespace, key and type. Reuse matching definitions.
4. Under Products, choose a real product and enter its facts. Start with player counts and minutes. Save. For a test on a shared store, use a draft product or a development store.
5. Customize the duplicate theme. Open Products, select the intended product template, then Add section → Game facts. Place it below the product information. Save and preview desktop and mobile.
6. Test a base game, an expansion and a product without data. Check links, edition compatibility, dates and text contrast before publishing. Remove the section in the theme editor to undo the layout change.

## Product fields

All fields are optional. Use the namespace `tabletop`. A single minimum or maximum displays as a bound. Equal bounds display once. Reversed ranges are hidden. An empty section is hidden from shoppers.

| Namespace and key | Shopify type | Fictional example |
|---|---|---|
| tabletop.player_count_min | Integer | 2 |
| tabletop.player_count_max | Integer | 4 |
| tabletop.playtime_minutes_min | Integer | 30 |
| tabletop.playtime_minutes_max | Integer | 45 |
| tabletop.age_minimum | Integer | 10 |
| tabletop.edition | Single line text | Expansion |
| tabletop.requires_base_game | Product reference | Select your base game |
| tabletop.required_base_name | Single line text | Harbor Lines |
| tabletop.compatible_editions | List of single line text | Core, Deluxe |
| tabletop.release_status | Single line text | Preorder |
| tabletop.shipping_note | Single line text | Ships separately from campaign rewards. |
| tabletop.expected_delivery | Date | Choose a confirmed delivery date |
| tabletop.rulebook_url | URL | Public HTTPS link to the rules |
| tabletop.how_to_play_url | URL | Public HTTPS link to the tutorial |

Set a positive minimum on numerical fields where appropriate. On an expansion, always add the backup name for shoppers who cannot access the referenced product in their market. Preview the item with that market selected. Remove or update obsolete delivery dates. Only use an estimated delivery date when it is appropriate for all customers seeing the product. Shipment and delivery are different events. A displayed status does not enable preorder payments or reserve stock.

## Reference

[Shopify theme code](https://help.shopify.com/en/manual/online-store/themes/customizing-themes/edit-code/edit-theme-code) · [Section schema](https://shopify.dev/docs/storefronts/themes/architecture/sections/section-schema) · [Product metafields](https://shopify.dev/docs/api/liquid/objects/metafield) · [Tabletop field dictionary](https://guildframe.com/resources/tabletop-shopify-metafield-schema)
