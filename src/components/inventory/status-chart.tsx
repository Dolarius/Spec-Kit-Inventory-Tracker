"use client";

import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { DashboardSummary } from "@/types/inventory";

const colors = {
  Normal: "#2f6f58",
  Yellow: "#b77b12",
  Red: "#b54435",
};

export function StatusChart({ summary }: { summary: DashboardSummary }) {
  const data = [
    { name: "Normal", value: summary.normalCount },
    { name: "Yellow", value: summary.yellowCount },
    { name: "Red", value: summary.redCount },
  ];

  return (
    <section className="rounded-lg border border-[var(--border)] bg-white p-4">
      <h2 className="text-base font-semibold">Item-Locations By Stock Status</h2>
      <div className="mt-3 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius={48} outerRadius={82} paddingAngle={3}>
              {data.map((entry) => (
                <Cell key={entry.name} fill={colors[entry.name as keyof typeof colors]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
