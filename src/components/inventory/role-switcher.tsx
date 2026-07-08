"use client";

import type { InventoryUser } from "@/types/inventory";

interface RoleSwitcherProps {
  users: InventoryUser[];
  activeUser: InventoryUser;
  onChangeUser: (userId: string) => void;
}

export function RoleSwitcher({ users, activeUser, onChangeUser }: RoleSwitcherProps) {
  return (
    <label className="grid gap-1 text-sm font-medium">
      Active Role
      <select
        className="rounded-md border border-[var(--border)] bg-white px-3 py-2"
        value={activeUser.id}
        onChange={(event) => onChangeUser(event.target.value)}
      >
        {users.map((user) => (
          <option key={user.id} value={user.id}>
            {user.role} · {user.name}
          </option>
        ))}
      </select>
    </label>
  );
}
