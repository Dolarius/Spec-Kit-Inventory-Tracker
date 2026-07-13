import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  restaurantLocations,
  seedInventoryItems,
  seedLocationQuantities,
  seedMovements,
  seedPhysicalCounts,
  seedReconciliations,
  seedTransfers,
} from "@/data/inventory-seed";
import { validateInventoryStateSnapshot } from "@/domain/validation";
import type { InventoryStateSnapshot, PersistenceResult } from "@/types/inventory";

const STATE_FILE_PATH = path.join(process.cwd(), "data", "inventory-state.json");
const STATE_SCHEMA_VERSION = 2;

function buildSeedSnapshot(): InventoryStateSnapshot {
  return {
    schemaVersion: STATE_SCHEMA_VERSION,
    locations: restaurantLocations,
    items: seedInventoryItems,
    locationQuantities: seedLocationQuantities,
    movements: seedMovements,
    transfers: seedTransfers,
    physicalCounts: seedPhysicalCounts,
    reconciliations: seedReconciliations,
    updatedAt: seedMovements[0]?.timestamp ?? new Date().toISOString(),
  };
}

async function writeSnapshotFile(snapshot: InventoryStateSnapshot) {
  await mkdir(path.dirname(STATE_FILE_PATH), { recursive: true });

  const serialized = `${JSON.stringify(snapshot, null, 2)}\n`;
  const temporaryPath = `${STATE_FILE_PATH}.tmp`;

  await writeFile(temporaryPath, serialized, "utf8");
  await rename(temporaryPath, STATE_FILE_PATH);
}

export async function readInventorySnapshot(): Promise<PersistenceResult> {
  try {
    const fileContents = await readFile(STATE_FILE_PATH, "utf8");
    const parsedSnapshot = JSON.parse(fileContents);
    const validation = validateInventoryStateSnapshot(parsedSnapshot);

    if (!validation.ok) {
      return validation;
    }

    return { ok: true, snapshot: validation.snapshot };
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") {
      const seedSnapshot = buildSeedSnapshot();
      await writeSnapshotFile(seedSnapshot);
      return { ok: true, snapshot: seedSnapshot };
    }

    return {
      ok: false,
      errorMessage: "Inventory state could not be loaded from the local demo file.",
    };
  }
}

export async function saveInventorySnapshot(snapshot: unknown): Promise<PersistenceResult> {
  const currentSnapshot = await readInventorySnapshot();
  const validation = validateInventoryStateSnapshot(
    {
      ...(typeof snapshot === "object" && snapshot !== null ? snapshot : {}),
      updatedAt: new Date().toISOString(),
    },
    currentSnapshot.ok ? currentSnapshot.snapshot : undefined,
  );

  if (!validation.ok) {
    return validation;
  }

  try {
    await writeSnapshotFile(validation.snapshot);
    return { ok: true, snapshot: validation.snapshot };
  } catch {
    return {
      ok: false,
      errorMessage: "Inventory state could not be saved to the local demo file.",
    };
  }
}
