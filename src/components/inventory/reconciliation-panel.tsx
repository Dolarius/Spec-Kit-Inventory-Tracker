"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import type {
  InventoryItem,
  InventoryUser,
  PhysicalCountInput,
  Reconciliation,
  RestaurantLocation,
} from "@/types/inventory";
import { physicalCountSchema } from "@/domain/validation";

interface ReconciliationPanelProps {
  items: InventoryItem[];
  locations: RestaurantLocation[];
  reconciliations: Reconciliation[];
  activeUser: InventoryUser;
  canSubmitCounts: boolean;
  canReview: boolean;
  message?: string;
  onSubmitCount: (input: PhysicalCountInput) => void;
  onReviewReconciliation: (reconciliationId: string, decision: "Approved" | "Rejected") => void;
}

export function ReconciliationPanel({
  items,
  locations,
  reconciliations,
  activeUser,
  canSubmitCounts,
  canReview,
  message,
  onSubmitCount,
  onReviewReconciliation,
}: ReconciliationPanelProps) {
  const [formError, setFormError] = useState<string | null>(null);
  const { register, handleSubmit, reset } = useForm<PhysicalCountInput>({
    defaultValues: {
      itemId: items[0]?.id ?? "",
      locationId: locations[0]?.id ?? "",
      countedQuantity: 0,
      submittedByUserId: activeUser.id,
      note: "",
    },
    values: {
      itemId: items[0]?.id ?? "",
      locationId: locations[0]?.id ?? "",
      countedQuantity: 0,
      submittedByUserId: activeUser.id,
      note: "",
    },
  });
  const pending = reconciliations.filter((reconciliation) => reconciliation.status === "Pending");

  function submit(values: PhysicalCountInput) {
    const parsed = physicalCountSchema.safeParse(values);

    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? "Check the physical count details.");
      return;
    }

    setFormError(null);
    onSubmitCount(parsed.data);
    reset({ ...parsed.data, countedQuantity: 0, submittedByUserId: activeUser.id, note: "" });
  }

  return (
    <section className="rounded-lg border border-[var(--border)] bg-white p-4">
      <h2 className="text-base font-semibold">Physical Counts</h2>
      <p className="mt-1 text-sm text-[var(--muted)]">
        Counts create pending reconciliation only when they differ from expected stock.
      </p>

      <form className="mt-4 grid gap-3" onSubmit={handleSubmit(submit)}>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1 text-sm font-medium">
            Item
            <select className="rounded-md border border-[var(--border)] bg-white px-3 py-2" disabled={!canSubmitCounts} {...register("itemId")}>
              {items.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-sm font-medium">
            Location
            <select className="rounded-md border border-[var(--border)] bg-white px-3 py-2" disabled={!canSubmitCounts} {...register("locationId")}>
              {locations.map((location) => (
                <option key={location.id} value={location.id}>
                  {location.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="grid gap-1 text-sm font-medium">
          Counted Quantity
          <input className="rounded-md border border-[var(--border)] px-3 py-2" disabled={!canSubmitCounts} step="0.01" type="number" {...register("countedQuantity", { valueAsNumber: true })} />
        </label>

        <input type="hidden" {...register("submittedByUserId")} />

        <label className="grid gap-1 text-sm font-medium">
          Note
          <textarea className="min-h-20 rounded-md border border-[var(--border)] px-3 py-2" disabled={!canSubmitCounts} {...register("note")} />
        </label>

        <button
          type="submit"
          disabled={!canSubmitCounts}
          className="rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-strong)]"
        >
          Submit Count
        </button>

        {(formError || message) && (
          <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-800">{formError ?? message}</p>
        )}
      </form>

      <div className="mt-5 border-t border-[var(--border)] pt-4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="text-sm font-semibold">Pending Reconciliations</h3>
          <span className="text-sm text-[var(--muted)]">{pending.length} pending</span>
        </div>

        {pending.length === 0 ? (
          <p className="text-sm text-[var(--muted)]">No pending count differences.</p>
        ) : (
          <div className="space-y-3">
            {pending.map((reconciliation) => {
              const item = items.find((candidate) => candidate.id === reconciliation.itemId);
              const location = locations.find((candidate) => candidate.id === reconciliation.locationId);

              return (
                <article key={reconciliation.id} className="rounded-md border border-[var(--border)] p-3">
                  <p className="font-medium">{item?.name ?? reconciliation.itemId}</p>
                  <p className="text-sm text-[var(--muted)]">
                    {location?.name ?? reconciliation.locationId} · expected {reconciliation.expectedQuantity}, counted {reconciliation.countedQuantity}
                  </p>
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      disabled={!canReview}
                      className="rounded-md border border-emerald-200 px-3 py-2 text-sm font-semibold text-emerald-800 hover:bg-emerald-50"
                      onClick={() => onReviewReconciliation(reconciliation.id, "Approved")}
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      disabled={!canReview}
                      className="rounded-md border border-red-200 px-3 py-2 text-sm font-semibold text-red-800 hover:bg-red-50"
                      onClick={() => onReviewReconciliation(reconciliation.id, "Rejected")}
                    >
                      Reject
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
