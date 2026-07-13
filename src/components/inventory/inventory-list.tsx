import { Pencil, Trash2 } from "lucide-react";
import type { InventoryItemWithStatus, Role } from "@/types/inventory";
import { canRemoveItems, canManageItems } from "@/domain/permissions";
import { StockStatusBadge } from "./stock-status-badge";

interface InventoryListProps {
  items: InventoryItemWithStatus[];
  activeRole: Role;
  selectedRowId?: string;
  onSelectItem: (itemId: string, locationId: string) => void;
  onEditItem: (item: InventoryItemWithStatus) => void;
  onRemoveItem: (itemId: string) => void;
}

export function InventoryList({
  items,
  activeRole,
  selectedRowId,
  onSelectItem,
  onEditItem,
  onRemoveItem,
}: InventoryListProps) {
  return (
    <section className="rounded-lg border border-[var(--border)] bg-white">
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] p-4">
        <h2 className="text-base font-semibold">Inventory Items</h2>
        <span className="text-sm text-[var(--muted)]">{items.length} active</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead className="bg-[var(--surface-strong)] text-xs uppercase text-[var(--muted)]">
            <tr>
              <th className="px-4 py-3">Location</th>
              <th className="px-4 py-3">Item</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Quantity</th>
              <th className="px-4 py-3">Threshold</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr
                key={item.rowId}
                className={selectedRowId === item.rowId ? "bg-emerald-50/70" : "border-t border-[var(--border)]"}
              >
                <td className="px-4 py-3 text-[var(--muted)]">{item.locationName}</td>
                <td className="px-4 py-3">
                  <button
                    type="button"
                    className="text-left font-medium text-[var(--foreground)] hover:text-[var(--accent)]"
                    onClick={() => onSelectItem(item.id, item.locationId)}
                  >
                    {item.name}
                  </button>
                </td>
                <td className="px-4 py-3 text-[var(--muted)]">{item.category}</td>
                <td className="px-4 py-3">
                  {item.currentQuantity} {item.unit}
                </td>
                <td className="px-4 py-3">{item.lowStockThreshold}</td>
                <td className="px-4 py-3">
                  <StockStatusBadge status={item.status} />
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className="rounded-md border border-[var(--border)] p-2 hover:bg-[var(--surface-strong)]"
                      disabled={!canManageItems(activeRole)}
                      onClick={() => onEditItem(item)}
                      aria-label={`Edit ${item.name}`}
                      title="Edit item"
                    >
                      <Pencil aria-hidden="true" className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      className="rounded-md border border-[var(--border)] p-2 hover:bg-red-50"
                      disabled={!canRemoveItems(activeRole)}
                      onClick={() => onRemoveItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                      title="Remove item"
                    >
                      <Trash2 aria-hidden="true" className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
