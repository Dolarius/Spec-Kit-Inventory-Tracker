import type { StockStatus } from "@/types/inventory";
import { cn } from "@/lib/utils";

const styles: Record<StockStatus, string> = {
  Normal: "border-emerald-200 bg-emerald-50 text-emerald-800",
  Yellow: "border-amber-200 bg-amber-50 text-amber-800",
  Red: "border-red-200 bg-red-50 text-red-800",
};

export function StockStatusBadge({ status }: { status: StockStatus }) {
  return (
    <span
      className={cn(
        "inline-flex min-w-20 items-center justify-center rounded-md border px-2.5 py-1 text-xs font-semibold",
        styles[status],
      )}
    >
      {status}
    </span>
  );
}
