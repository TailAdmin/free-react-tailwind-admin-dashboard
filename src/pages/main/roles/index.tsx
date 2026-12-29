
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const roles = [
  { value: "super_admin", label: "Super Admin" },
  { value: "pegawai_sains", label: "Pegawai Sains" },
  { value: "pakar_patologi", label: "Pakar Patologi" },
  { value: "staff", label: "Staff" },
];

const modules = [
  { key: "dashboard", label: "Dashboard" },
  { key: "calendar", label: "Calendar" },
  { key: "specimenManagement", label: "Specimen Management" },
  { key: "staffManagement", label: "Staff Management" },
  { key: "laboratoryManagement", label: "Laboratory Management" },
  { key: "documentsLinks", label: "Documents & Links" },
  { key: "reports", label: "Reports" },
];

type Permission = {
  role: string;
  module_key: string;
  can_view: boolean;
  can_create: boolean;
  can_edit: boolean;
  can_delete: boolean;
};

export default function RoleManagementPage() {
  const [selectedRole, setSelectedRole] = useState("staff");
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchPermissions() {
      setLoading(true);
      setError("");
      setMessage("");

      const { data, error } = await supabase
        .from("role_module_permissions")
        .select("*")
        .eq("role", selectedRole);

      if (error) {
        setError(error.message);
        setPermissions([]);
      } else {
        setPermissions(data ?? []);
      }

      setLoading(false);
    }

    fetchPermissions();
  }, [selectedRole]);

  
function handlePermissionChange(
  moduleKey: string,
  action: "can_view" | "can_create" | "can_edit" | "can_delete",
  checked: boolean
) {
  setPermissions((current) =>
    current.map((permission) =>
      permission.module_key === moduleKey
        ? { ...permission, [action]: checked }
        : permission
    )
  );
}

function handleSetAllPermissions(
  moduleKey: string,
  checked: boolean
) {
  setPermissions((current) =>
    current.map((permission) =>
      permission.module_key === moduleKey
        ? {
            ...permission,
            can_view: checked,
            can_create: checked,
            can_edit: checked,
            can_delete: checked,
          }
        : permission
    )
  );
}

  async function handleSave() {
    setSaving(true);
    setMessage("");
    setError("");

    const updatedPermissions = modules.map((module) => {
      const existing = permissions.find(
        (permission) => permission.module_key === module.key
      );

      return {
        role: selectedRole,
        module_key: module.key,
        can_view: existing?.can_view ?? false,
        can_create: existing?.can_create ?? false,
        can_edit: existing?.can_edit ?? false,
        can_delete: existing?.can_delete ?? false,
      };
    });

    const { error } = await supabase
      .from("role_module_permissions")
      .upsert(updatedPermissions, {
        onConflict: "role,module_key",
      });

    if (error) {
      setError(error.message);
    } else {
      setPermissions(updatedPermissions);
      setMessage("Permissions saved successfully.");
    }

    setSaving(false);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-800 dark:text-white">
          Role & Access Management
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Manage module permissions for each user role.
        </p>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="mb-6">
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
            Select Role
          </label>

          <select
            value={selectedRole}
            onChange={(event) => setSelectedRole(event.target.value)}
            className="w-full max-w-sm rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-brand-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
          >
            {roles.map((role) => (
              <option key={role.value} value={role.value}>
                {role.label}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <p className="py-8 text-center text-sm text-gray-500">
            Loading permissions...
          </p>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="px-4 py-3 font-semibold text-gray-700 dark:text-gray-300">
                      Module
                    </th>
                    {["View", "Create", "Edit", "Delete"].map((action) => (
                      <th
                        key={action}
                        className="px-4 py-3 text-center font-semibold text-gray-700 dark:text-gray-300"
                      >
                        {action}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {modules.map((module) => {
                    const permission = permissions.find(
                      (item) => item.module_key === module.key
                    );
const accessStatus =
  permission?.can_view &&
  permission?.can_create &&
  permission?.can_edit &&
  permission?.can_delete
    ? "Full Access"
    : !permission?.can_view &&
        !permission?.can_create &&
        !permission?.can_edit &&
        !permission?.can_delete
      ? "No Access"
      : permission?.can_view &&
          !permission?.can_create &&
          !permission?.can_edit &&
          !permission?.can_delete
        ? "View Only"
        : "Custom Access";
                    return (
                      <tr
                        key={module.key}
                        className="border-b border-gray-100 dark:border-gray-800"
                      >
                       
<td className="px-4 py-4 font-medium text-gray-800 dark:text-white">
 <div className="flex flex-col gap-1">
  <div className="flex flex-col gap-1">
    <span>{module.label}</span>

  <span
    className={`w-fit rounded-full px-2 py-0.5 text-xs font-medium ${
      accessStatus === "Full Access"
        ? "bg-green-100 text-green-700"
        : accessStatus === "View Only"
          ? "bg-blue-100 text-blue-700"
          : accessStatus === "No Access"
            ? "bg-gray-100 text-gray-600"
            : "bg-yellow-100 text-yellow-700"
    }`}
  >
    {accessStatus}
  </span>
</div>

    <div className="flex gap-3">
      <button
        type="button"
        onClick={() =>
          handleSetAllPermissions(module.key, true)
        }
        disabled={selectedRole === "super_admin"}
        className="text-xs font-medium text-brand-500 hover:underline disabled:cursor-not-allowed disabled:opacity-40"
      >
        Select All
      </button>

      <button
        type="button"
        onClick={() =>
          handleSetAllPermissions(module.key, false)
        }
        disabled={selectedRole === "super_admin"}
        className="text-xs font-medium text-red-500 hover:underline disabled:cursor-not-allowed disabled:opacity-40"
      >
        Clear All
      </button>
    </div>
  </div>
</td>


                        {(
                          [
                            "can_view",
                            "can_create",
                            "can_edit",
                            "can_delete",
                          ] as const
                        ).map((action) => (
                          <td key={action} className="px-4 py-4 text-center">
                            
                        <input
                          type="checkbox"
                          checked={permission?.[action] ?? false}
                          disabled={selectedRole === "super_admin"}
                          onChange={(event) =>
                            handlePermissionChange(
                            module.key,
                            action,
                            event.target.checked
                            )
                        }
                         className="size-4 cursor-pointer accent-brand-500 disabled:cursor-not-allowed disabled:opacity-50"
                        />

                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {error && (
              <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-400">
                {error}
              </p>
            )}

            {message && (
              <p className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-600 dark:bg-green-500/10 dark:text-green-400">
                {message}
              </p>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={handleSave}
                disabled={saving || selectedRole === "super_admin"}
                className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600 disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Permissions"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
