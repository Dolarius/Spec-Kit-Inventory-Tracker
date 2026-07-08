import type { MovementReason } from "@/types/inventory";

export const MOVEMENT_REASON_OPTIONS: Array<{
  value: MovementReason;
  label: string;
  direction: "increase" | "decrease" | "either";
}> = [
  { value: "Received", label: "Received", direction: "increase" },
  { value: "Returned to stock", label: "Returned to stock", direction: "increase" },
  { value: "Used", label: "Used", direction: "decrease" },
  { value: "Sold", label: "Sold", direction: "decrease" },
  { value: "Wasted", label: "Wasted", direction: "decrease" },
  { value: "Adjusted", label: "Adjusted", direction: "either" },
];

export function getReasonDirection(reason: MovementReason) {
  return MOVEMENT_REASON_OPTIONS.find((option) => option.value === reason)?.direction ?? "either";
}
