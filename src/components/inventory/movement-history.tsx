import type { InventoryItem, StockMovement } from "@/types/inventory";
import { formatMovementDateTime } from "@/lib/date-format";

interface MovementHistoryProps {
  movements: StockMovement[];
  selectedItem?: InventoryItem;
  inactiveItems: InventoryItem[];
}

export function MovementHistory({ movements, selectedItem, inactiveItems }: MovementHistoryProps) {
  return (
    <section className="rounded-lg border border-[var(--border)] bg-white p-4">
      <div className="mb-3">
        <h2 className="text-base font-semibold">Movement History</h2>
        <p className="text-sm text-[var(--muted)]">
          {selectedItem ? `${selectedItem.name} history` : "Select an item to review its movement history."}
        </p>
      </div>

      {inactiveItems.length > 0 && (
        <p className="mb-3 rounded-md bg-slate-50 px-3 py-2 text-sm text-slate-700">
          {inactiveItems.length} deactivated item{inactiveItems.length === 1 ? "" : "s"} still retain history.
        </p>
      )}

      {movements.length === 0 ? (
        <p className="text-sm text-[var(--muted)]">No movement history yet.</p>
      ) : (
        <div className="space-y-3">
          {movements.map((movement) => (
            <article key={movement.id} className="rounded-md border border-[var(--border)] p-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-medium">{movement.itemNameSnapshot}</h3>
                  <p className="text-sm text-[var(--muted)]">
                    {movement.locationNameSnapshot} · {movement.reason} by {movement.responsibleUserName}
                  </p>
                </div>
                <p className={movement.quantityChange >= 0 ? "font-semibold text-emerald-700" : "font-semibold text-red-700"}>
                  {movement.quantityChange > 0 ? "+" : ""}
                  {movement.quantityChange}
                </p>
              </div>
              <p className="mt-2 text-sm text-[var(--muted)]">
                {movement.quantityBefore} → {movement.quantityAfter} · {formatMovementDateTime(movement.timestamp)}
              </p>
              {movement.transferId && (
                <p className="mt-2 text-xs font-medium text-[var(--accent)]">
                  Linked transfer {movement.transferId}
                </p>
              )}
              {movement.reconciliationId && (
                <p className="mt-2 text-xs font-medium text-[var(--accent)]">
                  Reconciliation {movement.reconciliationId}
                </p>
              )}
              {movement.note && <p className="mt-2 text-sm">{movement.note}</p>}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
