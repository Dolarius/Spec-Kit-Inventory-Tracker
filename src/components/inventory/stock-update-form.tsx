"use client";

import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import type { InventoryItemWithStatus, InventoryUser, RestaurantLocation, StockMovementInput } from "@/types/inventory";
import { MOVEMENT_REASON_OPTIONS, getReasonDirection } from "@/domain/movement-reasons";
import { stockMovementSchema } from "@/domain/validation";

interface StockUpdateFormProps {
  items: InventoryItemWithStatus[];
  locations: RestaurantLocation[];
  users: InventoryUser[];
  selectedItemId?: string;
  selectedLocationId?: string;
  activeUser: InventoryUser;
  canRecord: boolean;
  message?: string;
  onSubmitMovement: (input: StockMovementInput) => void;
}

export function StockUpdateForm({
  items,
  locations,
  users,
  selectedItemId,
  selectedLocationId,
  activeUser,
  canRecord,
  message,
  onSubmitMovement,
}: StockUpdateFormProps) {
  const [formError, setFormError] = useState<string | null>(null);
  const { register, handleSubmit, reset, control } = useForm<StockMovementInput>({
    defaultValues: {
      itemId: selectedItemId ?? items[0]?.id ?? "",
      locationId: selectedLocationId ?? items[0]?.locationId ?? locations[0]?.id ?? "",
      responsibleUserId: activeUser.id,
      reason: "Used",
      quantityChange: -1,
      note: "",
    },
    values: {
      itemId: selectedItemId ?? items[0]?.id ?? "",
      locationId: selectedLocationId ?? items[0]?.locationId ?? locations[0]?.id ?? "",
      responsibleUserId: activeUser.id,
      reason: "Used",
      quantityChange: -1,
      note: "",
    },
  });

  const reason = useWatch({ control, name: "reason" });
  const direction = useMemo(() => getReasonDirection(reason), [reason]);

  function submit(values: StockMovementInput) {
    const parsed = stockMovementSchema.safeParse(values);

    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? "Check the stock movement details.");
      return;
    }

    setFormError(null);
    onSubmitMovement(parsed.data);
    reset({
      itemId: parsed.data.itemId,
      locationId: parsed.data.locationId,
      responsibleUserId: activeUser.id,
      reason: parsed.data.reason,
      quantityChange: direction === "increase" ? 1 : -1,
      note: "",
    });
  }

  return (
    <section className="rounded-lg border border-[var(--border)] bg-white p-4">
      <h2 className="text-base font-semibold">Record Stock Movement</h2>
      <p className="mt-1 text-sm text-[var(--muted)]">
        Every quantity change creates movement history with a reason and responsible user.
      </p>

      <form className="mt-4 grid gap-3" onSubmit={handleSubmit(submit)}>
        <label className="grid gap-1 text-sm font-medium">
          Inventory Item
          <select className="rounded-md border border-[var(--border)] bg-white px-3 py-2" disabled={!canRecord} {...register("itemId")}>
            {items.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-1 text-sm font-medium">
          Location
          <select className="rounded-md border border-[var(--border)] bg-white px-3 py-2" disabled={!canRecord} {...register("locationId")}>
            {locations.map((location) => (
              <option key={location.id} value={location.id}>
                {location.name}
              </option>
            ))}
          </select>
        </label>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1 text-sm font-medium">
            Movement Reason
            <select className="rounded-md border border-[var(--border)] bg-white px-3 py-2" disabled={!canRecord} {...register("reason")}>
              {MOVEMENT_REASON_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-1 text-sm font-medium">
            Quantity Change
            <input
              className="rounded-md border border-[var(--border)] px-3 py-2"
              disabled={!canRecord}
              step="0.01"
              type="number"
              {...register("quantityChange", { valueAsNumber: true })}
            />
          </label>
        </div>

        <label className="grid gap-1 text-sm font-medium">
          Responsible User
          <select className="rounded-md border border-[var(--border)] bg-white px-3 py-2" disabled={!canRecord} {...register("responsibleUserId")}>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name} ({user.role})
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-1 text-sm font-medium">
          Note
          <textarea
            className="min-h-20 rounded-md border border-[var(--border)] px-3 py-2"
            disabled={!canRecord}
            placeholder="Optional movement note"
            {...register("note")}
          />
        </label>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[var(--muted)]">
            Direction hint: {direction === "either" ? "adjustment can increase or decrease" : direction}
          </p>
          <button
            type="submit"
            disabled={!canRecord}
            className="rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-strong)]"
          >
            Save Movement
          </button>
        </div>

        {(formError || message) && (
          <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-800">{formError ?? message}</p>
        )}
      </form>
    </section>
  );
}
