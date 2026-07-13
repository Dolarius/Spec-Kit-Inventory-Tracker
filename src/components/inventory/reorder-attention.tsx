import type { InventoryItemWithStatus } from "@/types/inventory";
import { StockStatusBadge } from "./stock-status-badge";

export function ReorderAttention({ items }: { items: InventoryItemWithStatus[] }) {
  return (
    <section className="rounded-lg border border-[var(--border)] bg-white p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold">Reorder Attention</h2>
        <span className="text-sm text-[var(--muted)]">{items.length} items</span>
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-[var(--muted)]">No yellow or red items need review.</p>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.rowId} className="flex items-center justify-between gap-3 rounded-md bg-[var(--surface-strong)] p-3">
              <div className="min-w-0">
                <p className="truncate font-medium">{item.name}</p>
                <p className="text-sm text-[var(--muted)]">
                  {item.locationName} · {item.currentQuantity} {item.unit} / threshold {item.lowStockThreshold}
                </p>
              </div>
              <StockStatusBadge status={item.status} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
