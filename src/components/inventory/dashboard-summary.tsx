import { AlertTriangle, CheckCircle2, CircleGauge, Package } from "lucide-react";
import type { DashboardSummary } from "@/types/inventory";

export function DashboardSummaryCards({ summary }: { summary: DashboardSummary }) {
  const cards = [
    {
      label: "Red items",
      value: summary.redCount,
      icon: AlertTriangle,
      className: "border-red-200 bg-red-50 text-red-900",
    },
    {
      label: "Yellow items",
      value: summary.yellowCount,
      icon: CircleGauge,
      className: "border-amber-200 bg-amber-50 text-amber-900",
    },
    {
      label: "Normal items",
      value: summary.normalCount,
      icon: CheckCircle2,
      className: "border-emerald-200 bg-emerald-50 text-emerald-900",
    },
    {
      label: "Active items",
      value: summary.totalActiveItems,
      icon: Package,
      className: "border-slate-200 bg-white text-slate-900",
    },
  ];

  return (
    <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="Inventory status summary">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div key={card.label} className={`rounded-lg border p-4 ${card.className}`}>
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium">{card.label}</p>
              <Icon aria-hidden="true" className="h-5 w-5" />
            </div>
            <p className="mt-2 text-3xl font-semibold">{card.value}</p>
          </div>
        );
      })}
    </section>
  );
}
