"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { ClipboardList } from "lucide-react";
import { seedInventoryItems, seedMovements, seedUsers, restaurantLocation } from "@/data/inventory-seed";
import { applyStockMovement } from "@/domain/movements";
import {
  buildDashboardSummary,
  getActiveItems,
  getItemMovements,
} from "@/domain/inventory";
import { canManageItems, canRecordStockUpdate, canViewRecentMovements } from "@/domain/permissions";
import { createInventoryItem, removeInventoryItem, updateInventoryItem } from "@/domain/item-lifecycle";
import { buildStockStatusToast } from "@/domain/toast-notifications";
import type {
  InventoryItem,
  InventoryItemWithStatus,
  ItemFormInput,
  StockMovement,
  StockMovementInput,
} from "@/types/inventory";
import { DashboardSummaryCards } from "./dashboard-summary";
import { InventoryList } from "./inventory-list";
import { ItemForm } from "./item-form";
import { MovementHistory } from "./movement-history";
import { RecentMovements } from "./recent-movements";
import { ReorderAttention } from "./reorder-attention";
import { RoleSummary } from "./role-summary";
import { RoleSwitcher } from "./role-switcher";
import { StatusChart } from "./status-chart";
import { StockUpdateForm } from "./stock-update-form";

export function InventoryWorkspace() {
  const [items, setItems] = useState<InventoryItem[]>(seedInventoryItems);
  const [movements, setMovements] = useState<StockMovement[]>(seedMovements);
  const [activeUserId, setActiveUserId] = useState(seedUsers[1].id);
  const [selectedItemId, setSelectedItemId] = useState<string | undefined>(seedInventoryItems[0]?.id);
  const [editingItem, setEditingItem] = useState<InventoryItemWithStatus | null>(null);
  const [movementMessage, setMovementMessage] = useState<string | undefined>();
  const [catalogMessage, setCatalogMessage] = useState<string | undefined>();

  const activeUser = seedUsers.find((user) => user.id === activeUserId) ?? seedUsers[0];
  const activeItems = useMemo(() => getActiveItems(items), [items]);
  const inactiveItems = useMemo(() => items.filter((item) => !item.isActive), [items]);
  const summary = useMemo(() => buildDashboardSummary(items, movements), [items, movements]);
  const selectedItem = items.find((item) => item.id === selectedItemId);
  const selectedItemMovements = selectedItemId ? getItemMovements(movements, selectedItemId) : [];

  function handleSubmitMovement(input: StockMovementInput) {
    const responsibleUser = seedUsers.find((user) => user.id === input.responsibleUserId);
    const result = applyStockMovement(items, input, responsibleUser);

    if (!result.ok) {
      setMovementMessage(result.message);
      return;
    }

    setItems((currentItems) =>
      currentItems.map((item) => (item.id === result.item.id ? result.item : item)),
    );
    setMovements((currentMovements) => [result.movement, ...currentMovements]);
    setMovementMessage(undefined);
    setSelectedItemId(result.item.id);

    const toastPayload = buildStockStatusToast(
      result.previousStatus,
      result.nextStatus,
      result.item.name,
    );

    if (toastPayload) {
      const notify = toastPayload.status === "Red" ? toast.error : toast.warning;
      notify(toastPayload.itemName, {
        description: toastPayload.message,
      });
    }
  }

  function handleSubmitItem(input: ItemFormInput) {
    if (input.id) {
      setItems((currentItems) =>
        currentItems.map((item) => (item.id === input.id ? updateInventoryItem(item, input) : item)),
      );
      setEditingItem(null);
      setCatalogMessage("Inventory item updated.");
      return;
    }

    const newItem = createInventoryItem(input);
    setItems((currentItems) => [newItem, ...currentItems]);
    setSelectedItemId(newItem.id);
    setCatalogMessage("Inventory item created.");
  }

  function handleRemoveItem(itemId: string) {
    const item = items.find((candidate) => candidate.id === itemId);

    if (!item) {
      return;
    }

    const result = removeInventoryItem(items, movements, itemId);
    setItems(result.items);
    setEditingItem(null);

    if (result.mode === "deleted") {
      setCatalogMessage(`${item.name} was deleted because it had no movement history.`);
      if (selectedItemId === itemId) {
        setSelectedItemId(result.items.find((candidate) => candidate.isActive)?.id);
      }
      return;
    }

    setCatalogMessage(`${item.name} was deactivated so movement history remains available.`);
    if (selectedItemId === itemId) {
      setSelectedItemId(result.items.find((candidate) => candidate.isActive)?.id);
    }
  }

  function handleEditItem(item: InventoryItemWithStatus) {
    setEditingItem(item);
    setCatalogMessage(undefined);
  }

  const canRecord = canRecordStockUpdate(activeUser.role);
  const canManage = canManageItems(activeUser.role);
  const canViewRecent = canViewRecentMovements(activeUser.role);

  return (
    <main className="min-h-screen px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-5">
        <header className="flex flex-col gap-4 rounded-lg border border-[var(--border)] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="rounded-md bg-[var(--accent)] p-2 text-white">
              <ClipboardList aria-hidden="true" className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-[var(--muted)]">{restaurantLocation.name}</p>
              <h1 className="text-2xl font-semibold tracking-normal">Restaurant Inventory Tracker</h1>
            </div>
          </div>

          <div className="grid gap-3 sm:w-80">
            <RoleSwitcher users={seedUsers} activeUser={activeUser} onChangeUser={setActiveUserId} />
          </div>
        </header>

        <DashboardSummaryCards summary={summary} />

        <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
          <div className="grid gap-5">
            <InventoryList
              items={activeItems}
              activeRole={activeUser.role}
              selectedItemId={selectedItemId}
              onSelectItem={setSelectedItemId}
              onEditItem={handleEditItem}
              onRemoveItem={handleRemoveItem}
            />

            <div className="grid gap-5 lg:grid-cols-2">
              <StockUpdateForm
                items={activeItems}
                users={seedUsers.filter((user) => user.role !== "Purchasing")}
                selectedItemId={selectedItemId}
                activeUser={activeUser}
                canRecord={canRecord}
                message={movementMessage}
                onSubmitMovement={handleSubmitMovement}
              />
              <ItemForm
                editingItem={editingItem}
                canManage={canManage}
                onSubmitItem={handleSubmitItem}
                onCancelEdit={() => setEditingItem(null)}
              />
            </div>

            {catalogMessage && (
              <p className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
                {catalogMessage}
              </p>
            )}
          </div>

          <aside className="grid content-start gap-5">
            <RoleSummary role={activeUser.role} />
            <ReorderAttention items={summary.reorderAttentionItems} />
            <StatusChart summary={summary} />
            {canViewRecent && <RecentMovements movements={summary.recentMovements} />}
            <MovementHistory
              movements={selectedItemMovements}
              selectedItem={selectedItem}
              inactiveItems={inactiveItems}
            />
          </aside>
        </div>
      </div>
    </main>
  );
}
