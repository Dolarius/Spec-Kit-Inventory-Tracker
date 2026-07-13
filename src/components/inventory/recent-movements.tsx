import type { StockMovement } from "@/types/inventory";
import { formatMovementTime } from "@/lib/date-format";

export function RecentMovements({ movements }: { movements: StockMovement[] }) {
  return (
    <section className="rounded-lg border border-[var(--border)] bg-white p-4">
      <h2 className="text-base font-semibold">Recent Activity</h2>
      <div className="mt-3 space-y-3">
        {movements.map((movement) => (
          <div key={movement.id} className="flex items-start justify-between gap-3 border-b border-[var(--border)] pb-3 last:border-0 last:pb-0">
            <div className="min-w-0">
              <p className="truncate font-medium">{movement.itemNameSnapshot}</p>
              <p className="text-sm text-[var(--muted)]">
                {movement.locationNameSnapshot} · {movement.reason} · {movement.responsibleUserName}
                {movement.transferId ? " · linked transfer" : ""}
              </p>
            </div>
            <p className="shrink-0 text-sm text-[var(--muted)]">{formatMovementTime(movement.timestamp)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
