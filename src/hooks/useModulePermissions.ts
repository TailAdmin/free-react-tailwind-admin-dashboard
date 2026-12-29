
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts";

export type ModulePermission = {
  role: string;
  module_key: string;
  can_view: boolean;
  can_create: boolean;
  can_edit: boolean;
  can_delete: boolean;
};

export type PermissionAction =
  | "can_view"
  | "can_create"
  | "can_edit"
  | "can_delete";

export function useModulePermissions() {
  const { profile } = useAuth();

  const [permissions, setPermissions] = useState<
    ModulePermission[]
  >([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPermissions() {
      if (!profile) {
        setPermissions([]);
        setLoading(false);
        return;
      }

      setLoading(true);

      const { data, error } = await supabase
        .from("role_module_permissions")
        .select(
          "role, module_key, can_view, can_create, can_edit, can_delete"
        );

      if (error) {
        console.error("Permission fetch error:", error);
        setPermissions([]);
      } else {
        setPermissions(data ?? []);
      }

      setLoading(false);
    }

    fetchPermissions();
  }, [profile]);

  function hasPermission(
    moduleKey: string,
    action: PermissionAction = "can_view"
  ) {
    if (profile?.role === "super_admin") {
      return true;
    }

    const permission = permissions.find(
  (item) =>
    item.role === profile?.role &&
    item.module_key === moduleKey
);

    return permission?.[action] ?? false;
  }

  return {
    permissions,
    loading,
    hasPermission,
  };
}
