"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import type { InventoryItemWithStatus, ItemCategory, ItemFormInput, UnitOfMeasure } from "@/types/inventory";
import { itemFormSchema } from "@/domain/validation";

const categories: ItemCategory[] = [
  "Ingredient",
  "Raw material",
  "Consumable",
  "Beverage",
  "Product for sale",
  "Cleaning supply",
];

const units: UnitOfMeasure[] = ["kg", "grams", "liters", "bottles", "pieces", "cases", "heads"];

interface ItemFormProps {
  editingItem?: InventoryItemWithStatus | null;
  canManage: boolean;
  onSubmitItem: (input: ItemFormInput) => void;
  onCancelEdit: () => void;
}

export function ItemForm({ editingItem, canManage, onSubmitItem, onCancelEdit }: ItemFormProps) {
  const [formError, setFormError] = useState<string | null>(null);
  const { register, handleSubmit, reset } = useForm<ItemFormInput>({
    defaultValues: {
      name: "",
      category: "Ingredient",
      unit: "kg",
      currentQuantity: 0,
      lowStockThreshold: 0,
    },
  });

  useEffect(() => {
    if (editingItem) {
      reset({
        id: editingItem.id,
        name: editingItem.name,
        category: editingItem.category,
        unit: editingItem.unit,
        currentQuantity: editingItem.currentQuantity,
        lowStockThreshold: editingItem.lowStockThreshold,
      });
      return;
    }

    reset({
      name: "",
      category: "Ingredient",
      unit: "kg",
      currentQuantity: 0,
      lowStockThreshold: 0,
    });
  }, [editingItem, reset]);

  function submit(values: ItemFormInput) {
    const parsed = itemFormSchema.safeParse(values);

    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? "Check the item details.");
      return;
    }

    setFormError(null);
    onSubmitItem({ ...parsed.data, id: editingItem?.id });
    if (!editingItem) {
      reset();
    }
  }

  return (
    <section className="rounded-lg border border-[var(--border)] bg-white p-4">
      <h2 className="text-base font-semibold">{editingItem ? "Edit Inventory Item" : "Create Inventory Item"}</h2>
      <form className="mt-4 grid gap-3" onSubmit={handleSubmit(submit)}>
        <label className="grid gap-1 text-sm font-medium">
          Item Name
          <input className="rounded-md border border-[var(--border)] px-3 py-2" disabled={!canManage} {...register("name")} />
        </label>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1 text-sm font-medium">
            Category
            <select className="rounded-md border border-[var(--border)] bg-white px-3 py-2" disabled={!canManage} {...register("category")}>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-sm font-medium">
            Unit
            <select className="rounded-md border border-[var(--border)] bg-white px-3 py-2" disabled={!canManage} {...register("unit")}>
              {units.map((unit) => (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1 text-sm font-medium">
            {editingItem ? "Current Quantity" : "Starting Quantity For Selected Location"}
            <input
              className="rounded-md border border-[var(--border)] px-3 py-2"
              disabled={!canManage || Boolean(editingItem)}
              step="0.01"
              type="number"
              {...register("currentQuantity", { valueAsNumber: true })}
            />
          </label>
          <label className="grid gap-1 text-sm font-medium">
            Low-Stock Threshold
            <input
              className="rounded-md border border-[var(--border)] px-3 py-2"
              disabled={!canManage}
              step="0.01"
              type="number"
              {...register("lowStockThreshold", { valueAsNumber: true })}
            />
          </label>
        </div>

        {formError && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-800">{formError}</p>}

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={!canManage}
            className="rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-strong)]"
          >
            {editingItem ? "Save Item" : "Create Item"}
          </button>
          {editingItem && (
            <button type="button" className="rounded-md border border-[var(--border)] px-4 py-2 text-sm font-semibold" onClick={onCancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
