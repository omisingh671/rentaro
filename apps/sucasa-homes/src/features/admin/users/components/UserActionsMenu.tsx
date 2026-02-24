import type { AdminUser, UpdateUserVariables } from "../types";
import { type UserRole } from "@/configs/appConfig";
import { useAuthStore } from "@/stores/authStore";
import UserStatusToggle from "./UserStatusToggle";

type Props = {
  user: AdminUser;
  isUpdating: boolean;
  onUpdateUser: (vars: UpdateUserVariables) => void;
};

export default function UserActions({ user, isUpdating, onUpdateUser }: Props) {
  const currentUser = useAuthStore((s) => s.user);
  const isSelf = currentUser?.id === user.id;

  const disabled = isSelf || isUpdating;

  return (
    <div className="flex justify-end items-center gap-4">
      <select
        value={user.role}
        disabled={disabled}
        onChange={(e) =>
          onUpdateUser({
            userId: user.id,
            payload: { role: e.target.value as UserRole },
          })
        }
        className="rounded-md border border-slate-300 px-2 py-1 text-xs disabled:opacity-50"
      >
        <option value="ADMIN">ADMIN</option>
        <option value="MANAGER">MANAGER</option>
        <option value="STAFF">STAFF</option>
        <option value="GUEST">GUEST</option>
      </select>

      <UserStatusToggle
        checked={user.isActive}
        disabled={disabled}
        onChange={(next) =>
          onUpdateUser({
            userId: user.id,
            payload: { isActive: next },
          })
        }
      />
    </div>
  );
}
