"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { ClipboardList } from "lucide-react";
import {
  restaurantLocations,
  seedInventoryItems,
  seedLocationQuantities,
  seedMovements,
  seedPhysicalCounts,
  seedReconciliations,
  seedTransfers,
  seedUsers,
} from "@/data/inventory-seed";
import { applyStockMovement } from "@/domain/movements";
import { applyStockTransfer } from "@/domain/transfers";
import { decideReconciliation, submitPhysicalCount } from "@/domain/reconciliations";
import {
  buildDashboardSummary,
  getActiveItems,
  getItemMovements,
  makeRowId,
} from "@/domain/inventory";
import {
  canManageItems,
  canRecordStockUpdate,
  canReviewReconciliations,
  canSubmitPhysicalCounts,
  canTransferStock,
  canViewRecentMovements,
} from "@/domain/permissions";
import { createInventoryItem, removeInventoryItem, updateInventoryItem } from "@/domain/item-lifecycle";
import { buildStockStatusToast } from "@/domain/toast-notifications";
import type {
  InventoryItem,
  InventoryItemWithStatus,
  InventoryStateSnapshot,
  ItemFormInput,
  LocationInventory,
  LocationScope,
  PersistenceResult,
  PhysicalCount,
  PhysicalCountInput,
  Reconciliation,
  StockMovement,
  StockMovementInput,
  StockTransfer,
  StockTransferInput,
} from "@/types/inventory";
import { DashboardSummaryCards } from "./dashboard-summary";
import { InventoryList } from "./inventory-list";
import { ItemForm } from "./item-form";
import { LocationSwitcher } from "./location-switcher";
import { MovementHistory } from "./movement-history";
import { RecentMovements } from "./recent-movements";
import { ReconciliationPanel } from "./reconciliation-panel";
import { ReorderAttention } from "./reorder-attention";
import { RoleSummary } from "./role-summary";
import { RoleSwitcher } from "./role-switcher";
import { StatusChart } from "./status-chart";
import { StockUpdateForm } from "./stock-update-form";
import { TransferForm } from "./transfer-form";

export function InventoryWorkspace() {
  const [items, setItems] = useState<InventoryItem[]>(seedInventoryItems);
  const [locationQuantities, setLocationQuantities] = useState<LocationInventory[]>(seedLocationQuantities);
  const [movements, setMovements] = useState<StockMovement[]>(seedMovements);
  const [transfers, setTransfers] = useState<StockTransfer[]>(seedTransfers);
  const [physicalCounts, setPhysicalCounts] = useState<PhysicalCount[]>(seedPhysicalCounts);
  const [reconciliations, setReconciliations] = useState<Reconciliation[]>(seedReconciliations);
  const [activeUserId, setActiveUserId] = useState(seedUsers[1].id);
  const [locationScope, setLocationScope] = useState<LocationScope>("all");
  const [selectedItemId, setSelectedItemId] = useState<string | undefined>(seedInventoryItems[0]?.id);
  const [selectedLocationId, setSelectedLocationId] = useState<string | undefined>(restaurantLocations[0]?.id);
  const [editingItem, setEditingItem] = useState<InventoryItemWithStatus | null>(null);
  const [movementMessage, setMovementMessage] = useState<string | undefined>();
  const [transferMessage, setTransferMessage] = useState<string | undefined>();
  const [reconciliationMessage, setReconciliationMessage] = useState<string | undefined>();
  const [catalogMessage, setCatalogMessage] = useState<string | undefined>();
  const [persistenceMessage, setPersistenceMessage] = useState<string | undefined>();
  const [isLoadingSnapshot, setIsLoadingSnapshot] = useState(true);

  const activeUser = seedUsers.find((user) => user.id === activeUserId) ?? seedUsers[0];
  const activeRows = useMemo(
    () => getActiveItems(items, restaurantLocations, locationQuantities, locationScope),
    [items, locationQuantities, locationScope],
  );
  const allRows = useMemo(
    () => getActiveItems(items, restaurantLocations, locationQuantities, "all"),
    [items, locationQuantities],
  );
  const inactiveItems = useMemo(() => items.filter((item) => !item.isActive), [items]);
  const summary = useMemo(
    () => buildDashboardSummary(activeRows, movements, locationScope),
    [activeRows, movements, locationScope],
  );
  const selectedItem = items.find((item) => item.id === selectedItemId);
  const selectedRowId = selectedItemId && selectedLocationId ? makeRowId(selectedItemId, selectedLocationId) : undefined;
  const selectedItemMovements = getItemMovements(movements, selectedItemId, selectedLocationId);
  const activeCatalogItems = items.filter((item) => item.isActive);

  function buildSnapshot(next: {
    items?: InventoryItem[];
    locationQuantities?: LocationInventory[];
    movements?: StockMovement[];
    transfers?: StockTransfer[];
    physicalCounts?: PhysicalCount[];
    reconciliations?: Reconciliation[];
  }): InventoryStateSnapshot {
    return {
      schemaVersion: 2,
      locations: restaurantLocations,
      items: next.items ?? items,
      locationQuantities: next.locationQuantities ?? locationQuantities,
      movements: next.movements ?? movements,
      transfers: next.transfers ?? transfers,
      physicalCounts: next.physicalCounts ?? physicalCounts,
      reconciliations: next.reconciliations ?? reconciliations,
      updatedAt: new Date().toISOString(),
    };
  }

  async function persistSnapshot(next: Parameters<typeof buildSnapshot>[0]) {
    try {
      const response = await fetch("/api/inventory-state", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(buildSnapshot(next)),
      });
      const result = (await response.json()) as PersistenceResult;

      if (!response.ok || !result.ok) {
        setPersistenceMessage(
          result.ok
            ? "Inventory changes could not be saved to the local demo file."
            : result.errorMessage,
        );
        return;
      }

      setPersistenceMessage(undefined);
    } catch {
      setPersistenceMessage("Inventory changes could not be saved to the local demo file.");
    }
  }

  function notifyStatusTransition(
    previousStatus: "Normal" | "Yellow" | "Red",
    nextStatus: "Normal" | "Yellow" | "Red",
    itemName: string,
    locationName?: string,
  ) {
    const toastPayload = buildStockStatusToast(previousStatus, nextStatus, itemName, locationName);

    if (!toastPayload) {
      return;
    }

    const notify = toastPayload.status === "Red" ? toast.error : toast.warning;
    notify(toastPayload.itemName, {
      description: toastPayload.message,
    });
  }

  useEffect(() => {
    let isActive = true;

    async function loadSnapshot() {
      try {
        const response = await fetch("/api/inventory-state", { cache: "no-store" });
        const result = (await response.json()) as PersistenceResult;

        if (!isActive) {
          return;
        }

        if (!response.ok || !result.ok) {
          setPersistenceMessage(
            result.ok
              ? "Inventory state could not be loaded from the local demo file."
              : result.errorMessage,
          );
          return;
        }

        setItems(result.snapshot.items);
        setLocationQuantities(result.snapshot.locationQuantities);
        setMovements(result.snapshot.movements);
        setTransfers(result.snapshot.transfers);
        setPhysicalCounts(result.snapshot.physicalCounts);
        setReconciliations(result.snapshot.reconciliations);
        setSelectedItemId(result.snapshot.items.find((item) => item.isActive)?.id);
        setSelectedLocationId(result.snapshot.locations[0]?.id);
        setPersistenceMessage(undefined);
      } catch {
        if (isActive) {
          setPersistenceMessage("Inventory state could not be loaded from the local demo file.");
        }
      } finally {
        if (isActive) {
          setIsLoadingSnapshot(false);
        }
      }
    }

    loadSnapshot();

    return () => {
      isActive = false;
    };
  }, []);

  function handleSubmitMovement(input: StockMovementInput) {
    const responsibleUser = seedUsers.find((user) => user.id === input.responsibleUserId);
    const result = applyStockMovement(
      items,
      restaurantLocations,
      locationQuantities,
      input,
      responsibleUser,
    );

    if (!result.ok) {
      setMovementMessage(result.message);
      return;
    }

    const nextMovements = [result.movement, ...movements];
    setLocationQuantities(result.locationQuantities);
    setMovements(nextMovements);
    setMovementMessage(undefined);
    setSelectedItemId(result.movement.itemId);
    setSelectedLocationId(result.movement.locationId);
    void persistSnapshot({ locationQuantities: result.locationQuantities, movements: nextMovements });
    notifyStatusTransition(
      result.previousStatus,
      result.nextStatus,
      result.movement.itemNameSnapshot,
      result.movement.locationNameSnapshot,
    );
  }

  function handleSubmitTransfer(input: StockTransferInput) {
    const responsibleUser = seedUsers.find((user) => user.id === input.responsibleUserId);
    const result = applyStockTransfer(
      items,
      restaurantLocations,
      locationQuantities,
      input,
      responsibleUser,
    );

    if (!result.ok) {
      setTransferMessage(result.message);
      return;
    }

    const nextMovements = [...result.movements, ...movements];
    const nextTransfers = [result.transfer, ...transfers];
    setLocationQuantities(result.locationQuantities);
    setMovements(nextMovements);
    setTransfers(nextTransfers);
    setTransferMessage(undefined);
    setSelectedItemId(result.transfer.itemId);
    setSelectedLocationId(result.transfer.destinationLocationId);
    void persistSnapshot({
      locationQuantities: result.locationQuantities,
      movements: nextMovements,
      transfers: nextTransfers,
    });

    const item = items.find((candidate) => candidate.id === result.transfer.itemId);
    const sourceLocation = restaurantLocations.find((location) => location.id === result.transfer.sourceLocationId);
    const destinationLocation = restaurantLocations.find((location) => location.id === result.transfer.destinationLocationId);
    if (item) {
      notifyStatusTransition(result.sourcePreviousStatus, result.sourceNextStatus, item.name, sourceLocation?.name);
      notifyStatusTransition(result.destinationPreviousStatus, result.destinationNextStatus, item.name, destinationLocation?.name);
    }
  }

  function handleSubmitCount(input: PhysicalCountInput) {
    const submittingUser = seedUsers.find((user) => user.id === input.submittedByUserId);
    const result = submitPhysicalCount(
      items,
      restaurantLocations,
      locationQuantities,
      input,
      submittingUser,
    );

    if (!result.ok) {
      setReconciliationMessage(result.message);
      return;
    }

    const nextPhysicalCounts = [result.physicalCount, ...physicalCounts];
    const nextReconciliations = result.reconciliation
      ? [result.reconciliation, ...reconciliations]
      : reconciliations;

    setPhysicalCounts(nextPhysicalCounts);
    setReconciliations(nextReconciliations);
    setReconciliationMessage(
      result.reconciliation
        ? "Count submitted and pending reconciliation created."
        : "Count submitted with no stock difference.",
    );
    void persistSnapshot({
      physicalCounts: nextPhysicalCounts,
      reconciliations: nextReconciliations,
    });
  }

  function handleReviewReconciliation(reconciliationId: string, decision: "Approved" | "Rejected") {
    const result = decideReconciliation(
      items,
      restaurantLocations,
      locationQuantities,
      reconciliations,
      {
        reconciliationId,
        reviewedByUserId: activeUser.id,
        decision,
      },
      activeUser,
    );

    if (!result.ok) {
      setReconciliationMessage(result.message);
      return;
    }

    const nextReconciliations = reconciliations.map((reconciliation) =>
      reconciliation.id === result.reconciliation.id ? result.reconciliation : reconciliation,
    );
    const nextMovements = result.movement ? [result.movement, ...movements] : movements;
    setReconciliations(nextReconciliations);
    setLocationQuantities(result.locationQuantities);
    setMovements(nextMovements);
    setReconciliationMessage(`Reconciliation ${decision.toLowerCase()}.`);
    void persistSnapshot({
      locationQuantities: result.locationQuantities,
      movements: nextMovements,
      reconciliations: nextReconciliations,
    });

    if (result.movement && result.previousStatus && result.nextStatus) {
      notifyStatusTransition(
        result.previousStatus,
        result.nextStatus,
        result.movement.itemNameSnapshot,
        result.movement.locationNameSnapshot,
      );
    }
  }

  function handleSubmitItem(input: ItemFormInput) {
    if (input.id) {
      const nextItems = items.map((item) =>
        item.id === input.id ? updateInventoryItem(item, input) : item,
      );

      setItems(nextItems);
      setEditingItem(null);
      setCatalogMessage("Inventory item updated.");
      void persistSnapshot({ items: nextItems });
      return;
    }

    const newItem = createInventoryItem(input);
    const now = new Date().toISOString();
    const initialLocationId =
      selectedLocationId && selectedLocationId !== "all" ? selectedLocationId : restaurantLocations[0].id;
    const newQuantities: LocationInventory[] = restaurantLocations.map((location) => ({
      itemId: newItem.id,
      locationId: location.id,
      currentQuantity: location.id === initialLocationId ? input.currentQuantity : 0,
      updatedAt: now,
    }));
    const nextItems = [newItem, ...items];
    const nextLocationQuantities = [...newQuantities, ...locationQuantities];

    setItems(nextItems);
    setLocationQuantities(nextLocationQuantities);
    setSelectedItemId(newItem.id);
    setSelectedLocationId(initialLocationId);
    setCatalogMessage("Inventory item created.");
    void persistSnapshot({ items: nextItems, locationQuantities: nextLocationQuantities });
  }

  function handleRemoveItem(itemId: string) {
    const item = items.find((candidate) => candidate.id === itemId);

    if (!item) {
      return;
    }

    const result = removeInventoryItem(items, movements, itemId);
    const nextSelectedItemId =
      selectedItemId === itemId ? result.items.find((candidate) => candidate.isActive)?.id : selectedItemId;

    setItems(result.items);
    setEditingItem(null);
    setSelectedItemId(nextSelectedItemId);
    void persistSnapshot({ items: result.items });

    if (result.mode === "deleted") {
      setCatalogMessage(`${item.name} was deleted because it had no movement history.`);
      return;
    }

    setCatalogMessage(`${item.name} was deactivated so movement history remains available.`);
  }

  function handleEditItem(item: InventoryItemWithStatus) {
    setEditingItem(item);
    setCatalogMessage(undefined);
  }

  function handleSelectRow(itemId: string, locationId: string) {
    setSelectedItemId(itemId);
    setSelectedLocationId(locationId);
  }

  const canRecord = canRecordStockUpdate(activeUser.role);
  const canManage = canManageItems(activeUser.role);
  const canViewRecent = canViewRecentMovements(activeUser.role);
  const canTransfer = canTransferStock(activeUser.role);
  const canSubmitCounts = canSubmitPhysicalCounts(activeUser.role);
  const canReview = canReviewReconciliations(activeUser.role);

  return (
    <main className="min-h-screen px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-5">
        <header className="flex flex-col gap-4 rounded-lg border border-[var(--border)] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="rounded-md bg-[var(--accent)] p-2 text-white">
              <ClipboardList aria-hidden="true" className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-[var(--muted)]">
                Main Kitchen + Patio Bar
              </p>
              <h1 className="text-2xl font-semibold tracking-normal">Restaurant Inventory Tracker</h1>
            </div>
          </div>

          <div className="grid gap-3 sm:w-80">
            <RoleSwitcher users={seedUsers} activeUser={activeUser} onChangeUser={setActiveUserId} />
          </div>
        </header>

        {isLoadingSnapshot && (
          <p className="rounded-md border border-[var(--border)] bg-white px-4 py-3 text-sm text-[var(--muted)]">
            Loading local demo inventory state...
          </p>
        )}

        {persistenceMessage && (
          <p className="rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            {persistenceMessage}
          </p>
        )}

        <LocationSwitcher
          locations={restaurantLocations}
          activeScope={locationScope}
          onChangeScope={setLocationScope}
        />
        <DashboardSummaryCards summary={summary} />

        <div className="grid gap-5 xl:grid-cols-[1fr_380px]">
          <div className="grid gap-5">
            <InventoryList
              items={activeRows}
              activeRole={activeUser.role}
              selectedRowId={selectedRowId}
              onSelectItem={handleSelectRow}
              onEditItem={handleEditItem}
              onRemoveItem={handleRemoveItem}
            />

            <div className="grid gap-5 lg:grid-cols-2">
              <StockUpdateForm
                items={allRows}
                locations={restaurantLocations}
                users={seedUsers.filter((user) => user.role !== "Purchasing")}
                selectedItemId={selectedItemId}
                selectedLocationId={selectedLocationId}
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

            <div className="grid gap-5 lg:grid-cols-2">
              <TransferForm
                items={activeCatalogItems}
                locations={restaurantLocations}
                users={seedUsers.filter((user) => user.role === "Admin" || user.role === "Manager")}
                activeUser={activeUser}
                canTransfer={canTransfer}
                message={transferMessage}
                onSubmitTransfer={handleSubmitTransfer}
              />
              <ReconciliationPanel
                items={activeCatalogItems}
                locations={restaurantLocations}
                reconciliations={reconciliations}
                activeUser={activeUser}
                canSubmitCounts={canSubmitCounts}
                canReview={canReview}
                message={reconciliationMessage}
                onSubmitCount={handleSubmitCount}
                onReviewReconciliation={handleReviewReconciliation}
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
