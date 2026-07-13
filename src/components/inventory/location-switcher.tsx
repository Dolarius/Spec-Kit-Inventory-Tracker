import type { LocationScope, RestaurantLocation } from "@/types/inventory";

interface LocationSwitcherProps {
  locations: RestaurantLocation[];
  activeScope: LocationScope;
  onChangeScope: (scope: LocationScope) => void;
}

export function LocationSwitcher({ locations, activeScope, onChangeScope }: LocationSwitcherProps) {
  return (
    <section className="rounded-lg border border-[var(--border)] bg-white p-4">
      <h2 className="text-base font-semibold">Location Scope</h2>
      <div className="mt-3 grid grid-cols-3 gap-2">
        <button
          type="button"
          className={`rounded-md border px-3 py-2 text-sm font-medium ${activeScope === "all" ? "border-[var(--accent)] bg-emerald-50 text-[var(--accent)]" : "border-[var(--border)]"}`}
          onClick={() => onChangeScope("all")}
        >
          All
        </button>
        {locations.map((location) => (
          <button
            key={location.id}
            type="button"
            className={`rounded-md border px-3 py-2 text-sm font-medium ${activeScope === location.id ? "border-[var(--accent)] bg-emerald-50 text-[var(--accent)]" : "border-[var(--border)]"}`}
            onClick={() => onChangeScope(location.id)}
          >
            {location.name}
          </button>
        ))}
      </div>
    </section>
  );
}
