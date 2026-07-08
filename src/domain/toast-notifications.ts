import type { StockStatus, ToastNotificationPayload } from "@/types/inventory";

export function buildStockStatusToast(
  previousStatus: StockStatus,
  nextStatus: StockStatus,
  itemName: string,
): ToastNotificationPayload | null {
  if (previousStatus === nextStatus || (nextStatus !== "Yellow" && nextStatus !== "Red")) {
    return null;
  }

  if (nextStatus === "Red") {
    return {
      status: "Red",
      itemName,
      message: `${itemName} is at or below its low-stock threshold.`,
    };
  }

  return {
    status: "Yellow",
    itemName,
    message: `${itemName} is above threshold but within the 20% warning range.`,
  };
}
