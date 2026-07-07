# Example Inventory List

This is a rough example of the kinds of items the restaurant may want to track. It is not a final import file or technical data model. It is meant to show realistic inventory categories, units, current quantities, and low-stock thresholds.

Some values may be inconsistent because the current spreadsheet is also inconsistent. The app should eventually make this easier to understand.

| Item | Category | Current Quantity | Unit | Low-Stock Threshold | Notes |
| --- | --- | ---: | --- | ---: | --- |
| Tomatoes | Ingredient | 8 | kg | 10 | Used heavily before lunch service. Often runs low on weekends. |
| Mozzarella | Ingredient | 4 | kg | 5 | Critical for pizza and salads. |
| Flour | Raw material | 18 | kg | 15 | Used for dough prep. Should not run out before morning prep. |
| Olive oil | Ingredient | 3 | liters | 4 | Hard to notice until bottle is almost empty. |
| Chicken breast | Ingredient | 6 | kg | 8 | Needs careful tracking because it affects daily specials. |
| Ground beef | Ingredient | 5 | kg | 5 | At threshold, should probably show red. |
| Lettuce | Ingredient | 12 | heads | 8 | Spoils quickly, waste should be tracked. |
| Potatoes | Ingredient | 20 | kg | 12 | Usually safe but still needs weekly check. |
| Milk | Ingredient | 7 | liters | 6 | Close to threshold depending on breakfast demand. |
| Eggs | Ingredient | 90 | pieces | 60 | Staff sometimes count by tray instead of pieces. |
| Bottled water | Product for sale | 36 | bottles | 24 | Sold directly to customers. |
| House wine | Product for sale | 10 | bottles | 12 | Below threshold, should show red. |
| Beer bottles | Product for sale | 48 | bottles | 36 | Needs reorder before weekend. |
| Takeout boxes | Consumable | 80 | pieces | 100 | Below threshold, affects delivery orders. |
| Napkins | Consumable | 250 | pieces | 150 | Not urgent but should be visible. |
| Cleaning spray | Consumable | 2 | bottles | 2 | At threshold. Could be red even if not food. |
| Dish soap | Consumable | 5 | liters | 3 | Checked by closing staff. |
| Coffee beans | Ingredient | 3 | kg | 4 | Important for breakfast and lunch. |
| Sugar packets | Consumable | 300 | pieces | 200 | Lower priority than ingredients. |
| Frozen fries | Ingredient | 9 | kg | 10 | Near or below threshold depending on exact rule. |

## Notes From Current Spreadsheet

- Some items are counted by weight, some by pieces, and some by bottles or cases.
- Staff sometimes write units in the notes column instead of using a consistent unit field.
- Some thresholds may need adjustment after the restaurant uses the app for a few weeks.
- Items like tomatoes, mozzarella, flour, chicken, and takeout boxes should be easy to spot because they affect service quickly.
- Consumables should still be tracked even if they are not ingredients.
- Products for sale, such as bottled drinks, should be tracked too because they can run out before the manager notices.

## Example Status Expectations

- House wine should probably show red because the current quantity is below the low-stock threshold.
- Ground beef should probably show red because it is exactly at the threshold.
- Frozen fries may be red if the app treats at-or-below threshold as urgent.
- Tomatoes may be yellow because they are close to the threshold but not necessarily below it, depending on the final warning rule.
- Takeout boxes should show red because they are below threshold and affect customer orders.

## Open Questions From This List

- Should the app allow different units for the same item, such as tray and pieces for eggs?
- Should non-food consumables use the same low-stock rules as ingredients?
- Should items at exactly the threshold be red, or only items below the threshold?
- Should the owner be able to mark certain items as critical so they appear more prominently?
- Should the dashboard separate ingredients, saleable products, and consumables?
