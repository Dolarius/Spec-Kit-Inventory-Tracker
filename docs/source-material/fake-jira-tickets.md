# Fake Jira Tickets - Restaurant Inventory Tracker

These tickets are intentionally written in a semi-realistic business style. Some details are incomplete or slightly ambiguous.

## INV-1: Create Inventory Item Catalog

As a manager, I want to create and manage inventory items so that the restaurant has one place to track ingredients, consumables, and products for sale.

Notes:
- Item should have name, category, unit, current quantity, and low-stock threshold.
- Categories might be ingredients, beverages, consumables, products for sale.
- Not sure if cost is needed in MVP.

Acceptance ideas:
- Manager can add an item.
- Manager can edit item details.
- Staff can view items.
- Deleting items needs to be restricted somehow.

## INV-2: Record Stock Movement With Reason

As the owner, I want every stock change to have a reason and responsible user so that quantity changes are explainable.

Notes:
- Movement reasons: received, used, sold, wasted, adjusted, returned to stock.
- Waste should maybe be separate from adjustment.
- Old history should not be casually deleted.

Acceptance ideas:
- When stock changes, movement history is created.
- History shows item, quantity change, user, reason, and date/time.
- Staff should not be able to erase old movement history.

## INV-3: Show Yellow Warning For Items Close To Threshold

As a manager, I want items that are close to their low-stock threshold to be shown in yellow so that staff can act before the item becomes urgent.

Notes:
- Yellow means "pay attention soon".
- Red means already at or below threshold.
- Exact definition of "close" is not fully decided.
- Maybe close means within 20% above the threshold.

Acceptance ideas:
- Items close to low-stock threshold are visually marked yellow.
- Yellow items are separate from red urgent items.
- The dashboard or inventory list should make yellow items easy to find.

## INV-4: Show Red Warning For Items At Or Below Threshold

As a manager, I want items at or below their low-stock threshold to be shown in red so that urgent reorder needs are obvious.

Notes:
- Red should mean the item is already in the low-stock threshold.
- Red should feel more urgent than yellow.
- This is mainly for preventing stockouts.

Acceptance ideas:
- Items at or below threshold are marked red.
- Red items appear in the low-stock view.
- Staff and managers can clearly distinguish red from yellow items.

## INV-5: Add Toaster Notifications For Yellow And Red Stock Items

As a manager, I want the app to show a toaster notification when items become yellow or red so that important stock warnings are not missed.

Notes:
- "Toaster" means an in-app toast notification.
- Yellow toaster: item is close to low-stock threshold.
- Red toaster: item is at or below low-stock threshold.
- Red toaster should be more urgent than yellow.
- Need to avoid annoying users with too many repeated notifications.
- Not sure if toaster should appear only after stock update or also when opening dashboard.

Acceptance ideas:
- When an item becomes yellow after a stock change, show a yellow warning toast.
- When an item becomes red after a stock change, show a red urgent toast.
- Toast text should include the item name and why attention is needed.
- Toasts should not keep repeating constantly for the same unchanged item.

## INV-6: Basic Dashboard For Owner And Manager

As an owner, I want a simple dashboard so that I can quickly understand inventory status without opening a spreadsheet.

Notes:
- Show low-stock count.
- Show recent stock movements.
- Maybe show graph by category or status.
- Keep it simple for MVP.

Acceptance ideas:
- Dashboard shows urgent red items.
- Dashboard shows warning yellow items.
- Dashboard shows recent inventory activity.
- Some visual summary or graph would be nice if easy.

## INV-7: Role Expectations

As the owner, I want different roles to have different levels of access so that staff can update inventory without having full control.

Notes:
- Admin has all rights: read, create, edit, delete.
- Manager can create and edit most inventory information.
- Staff can view and update stock but should not delete items or history.
- Purchasing can view items that need reorder.
- Exact permissions may need refinement.

Acceptance ideas:
- Staff cannot delete movement history.
- Admin can manage users and settings.
- Manager has more access than staff.
- Purchasing can identify reorder needs.
