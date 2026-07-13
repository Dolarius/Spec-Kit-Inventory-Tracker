import type { StockStatus, ToastNotificationPayload } from "@/types/inventory";

export function buildStockStatusToast(
  previousStatus: StockStatus,
  nextStatus: StockStatus,
  itemName: string,
  locationName?: string,
): ToastNotificationPayload | null {
  if (previousStatus === nextStatus || (nextStatus !== "Yellow" && nextStatus !== "Red")) {
    return null;
  }

  const scopedName = locationName ? `${itemName} at ${locationName}` : itemName;

  if (nextStatus === "Red") {
    return {
      status: "Red",
      itemName: scopedName,
      message: `${scopedName} is at or below its low-stock threshold.`,
    };
  }

  return {
    status: "Yellow",
    itemName: scopedName,
    message: `${scopedName} is above threshold but within the 20% warning range.`,
  };
}
