import type { Role } from "@/types/inventory";

const roleCopy: Record<Role, string> = {
  Admin: "Broad catalog and stock control. Movement history remains append-only.",
  Manager: "Can manage items, record stock, and review recent movement history.",
  Staff: "Can view inventory and record stock updates. Cannot remove items or history.",
  Purchasing: "Can focus on red and yellow reorder attention. Purchase orders are out of scope.",
};

export function RoleSummary({ role }: { role: Role }) {
  return (
    <div className="rounded-lg border border-[var(--border)] bg-white p-4">
      <p className="text-sm font-semibold">{role} mode</p>
      <p className="mt-1 text-sm text-[var(--muted)]">{roleCopy[role]}</p>
    </div>
  );
}
