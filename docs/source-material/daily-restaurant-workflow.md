# Daily Restaurant Workflow Notes

These notes describe how inventory is handled during a normal restaurant day. They are not final requirements, just business context.

## Morning / Before Service

- Manager or kitchen lead checks what ingredients are available before prep starts.
- They mainly care about critical items: meat, vegetables, flour, oil, dairy, drinks, takeout packaging.
- If something is already low, they need to know before lunch service, not during service.
- Low-stock items should be visible quickly, ideally from the dashboard.
- Staff may do a quick physical check for important items.

## Receiving Deliveries

- Deliveries usually happen before or between service periods.
- Someone checks what arrived and updates the inventory.
- Received stock should increase the item quantity.
- It should be clear who received the stock and when.
- For MVP, we do not need purchase orders. Just record that stock was received.

## Prep And Service

- Ingredients are used during prep and service.
- Staff may not update every small usage immediately.
- Some updates may happen in batches, such as after prep or at the end of the day.
- The app should not require too much detail for each update or staff will avoid using it.

## Waste / Spoilage

- Waste happens when ingredients spoil, get damaged, are prepared incorrectly, or cannot be used.
- Waste should be tracked separately from normal usage because the owner wants to understand losses.
- Staff should be able to record waste quickly with a reason.

## Stock Corrections

- Sometimes the system count will not match the physical count.
- When that happens, a manager or staff member needs to correct the quantity.
- Corrections should explain why the change was made.
- It may be better to create a new correction record instead of editing old history.

## End Of Day

- Manager may review recent stock changes.
- Manager checks what is low and what should be ordered.
- Owner may look at movement history if numbers seem wrong.
- Purchasing person or manager prepares a reorder list.

## Important Operational Notes

- The app should be fast enough for staff to use during a busy restaurant day.
- Staff should not need to understand technical inventory terms.
- The dashboard should answer: what needs attention right now?
- Movement history is important because the owner does not trust unexplained spreadsheet changes.
- The first version should support one restaurant location.
