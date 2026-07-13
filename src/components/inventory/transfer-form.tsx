"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import type { InventoryItem, InventoryUser, RestaurantLocation, StockTransferInput } from "@/types/inventory";
import { stockTransferSchema } from "@/domain/validation";

interface TransferFormProps {
  items: InventoryItem[];
  locations: RestaurantLocation[];
  users: InventoryUser[];
  activeUser: InventoryUser;
  canTransfer: boolean;
  message?: string;
  onSubmitTransfer: (input: StockTransferInput) => void;
}

export function TransferForm({
  items,
  locations,
  users,
  activeUser,
  canTransfer,
  message,
  onSubmitTransfer,
}: TransferFormProps) {
  const [formError, setFormError] = useState<string | null>(null);
  const { register, handleSubmit, reset } = useForm<StockTransferInput>({
    defaultValues: {
      itemId: items[0]?.id ?? "",
      sourceLocationId: locations[0]?.id ?? "",
      destinationLocationId: locations[1]?.id ?? locations[0]?.id ?? "",
      quantity: 1,
      responsibleUserId: activeUser.id,
      note: "",
    },
    values: {
      itemId: items[0]?.id ?? "",
      sourceLocationId: locations[0]?.id ?? "",
      destinationLocationId: locations[1]?.id ?? locations[0]?.id ?? "",
      quantity: 1,
      responsibleUserId: activeUser.id,
      note: "",
    },
  });

  function submit(values: StockTransferInput) {
    const parsed = stockTransferSchema.safeParse(values);

    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? "Check the transfer details.");
      return;
    }

    setFormError(null);
    onSubmitTransfer(parsed.data);
    reset({ ...parsed.data, responsibleUserId: activeUser.id, quantity: 1, note: "" });
  }

  return (
    <section className="rounded-lg border border-[var(--border)] bg-white p-4">
      <h2 className="text-base font-semibold">Transfer Stock</h2>
      <p className="mt-1 text-sm text-[var(--muted)]">
        Transfers create linked movement history for both locations.
      </p>

      <form className="mt-4 grid gap-3" onSubmit={handleSubmit(submit)}>
        <label className="grid gap-1 text-sm font-medium">
          Inventory Item
          <select className="rounded-md border border-[var(--border)] bg-white px-3 py-2" disabled={!canTransfer} {...register("itemId")}>
            {items.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1 text-sm font-medium">
            Source
            <select className="rounded-md border border-[var(--border)] bg-white px-3 py-2" disabled={!canTransfer} {...register("sourceLocationId")}>
              {locations.map((location) => (
                <option key={location.id} value={location.id}>
                  {location.name}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-sm font-medium">
            Destination
            <select className="rounded-md border border-[var(--border)] bg-white px-3 py-2" disabled={!canTransfer} {...register("destinationLocationId")}>
              {locations.map((location) => (
                <option key={location.id} value={location.id}>
                  {location.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="grid gap-1 text-sm font-medium">
          Quantity
          <input
            className="rounded-md border border-[var(--border)] px-3 py-2"
            disabled={!canTransfer}
            step="0.01"
            type="number"
            {...register("quantity", { valueAsNumber: true })}
          />
        </label>

        <label className="grid gap-1 text-sm font-medium">
          Responsible User
          <select className="rounded-md border border-[var(--border)] bg-white px-3 py-2" disabled={!canTransfer} {...register("responsibleUserId")}>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name} ({user.role})
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-1 text-sm font-medium">
          Note
          <textarea className="min-h-20 rounded-md border border-[var(--border)] px-3 py-2" disabled={!canTransfer} {...register("note")} />
        </label>

        <button
          type="submit"
          disabled={!canTransfer}
          className="rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-strong)]"
        >
          Save Transfer
        </button>

        {(formError || message) && (
          <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-800">{formError ?? message}</p>
        )}
      </form>
    </section>
  );
}
