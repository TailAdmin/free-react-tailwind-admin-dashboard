
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type UserProfile = {
  id: string;
  full_name: string;
  display_name: string | null;
  email: string | null;
  position: string | null;
  role: string;
  created_at: string;
};

const roleLabels: Record<string, string> = {
  super_admin: "Super Admin",
  pegawai_sains: "Pegawai Sains",
  pakar_patologi: "Pakar Patologi",
  staff: "Staff",
};

export default function UserManagementPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    full_name: "",
    display_name: "",
    email: "",
    position: "",
    role: "staff",
    password: "",
});
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function handleCreateUser() {
  setSaving(true);
  setError("");

  const { data, error } = await supabase.functions.invoke(
    "create-user",
    {
      body: formData,
    }
  );

if (error) {
  setError(error.message);
  setSaving(false);
  return;
}

  if (data?.error) {
    setError(data.error);
    setSaving(false);
    return;
  }

  setShowForm(false);

  setFormData({
    full_name: "",
    display_name: "",
    email: "",
    position: "",
    role: "staff",
    password: "",
  });

  const { data: updatedUsers } = await supabase
    .from("profiles")
    .select("id, full_name, display_name, email, position, role, created_at")
    .order("created_at", { ascending: false });

  if (updatedUsers) {
    setUsers(updatedUsers);
  }

  setSaving(false);
}
  
  async function handleDeleteUser(userId: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmed) return;

    setError("");

    const { data, error } = await supabase.functions.invoke(
      "delete-user",
      {
        body: { user_id: userId },
      }
    );

    if (error) {
      setError(error.message);
      return;
    }

    if (data?.error) {
      setError(data.error);
      return;
    }

    setUsers((currentUsers) =>
      currentUsers.filter((user) => user.id !== userId)
    );
  }
  function handleEditUser(user: UserProfile) {
    setEditingUserId(user.id);

    setFormData({
      full_name: user.full_name,
      display_name: user.display_name || "",
      email: user.email || "",
      position: user.position || "",
      role: user.role,
      password: "",
    });

    setShowForm(true);
  }
    async function handleUpdateUser() {
    if (!editingUserId) return;

    setSaving(true);
    setError("");

    const { data, error } = await supabase.functions.invoke(
      "update-user",
      {
        body: {
          user_id: editingUserId,
          full_name: formData.full_name,
          display_name: formData.display_name,
          email: formData.email,
          position: formData.position,
          role: formData.role,
        },
      }
    );

    if (error) {
      setError(error.message);
      setSaving(false);
      return;
    }

    if (data?.error) {
      setError(data.error);
      setSaving(false);
      return;
    }

    const { data: updatedUsers, error: fetchError } = await supabase
      .from("profiles")
      .select("id, full_name, display_name, email, position, role, created_at")
      .order("created_at", { ascending: false });

    if (fetchError) {
      setError(fetchError.message);
      setSaving(false);
      return;
    }

    setUsers(updatedUsers || []);
    setShowForm(false);
    setEditingUserId(null);

    setFormData({
      full_name: "",
      display_name: "",
      email: "",
      position: "",
      role: "staff",
      password: "",
    });

    setSaving(false);
  }
useEffect(() => {
    async function fetchUsers() {
      setLoading(true);
      setError("");

      const { data, error } = await supabase
        .from("profiles")
        .select("id, full_name, display_name, email, position, role, created_at")
        .order("created_at", { ascending: false });

      if (error) {
        setError(error.message);
      } else {
        setUsers(data ?? []);
      }

      setLoading(false);
    }

    fetchUsers();
  }, []);

  return (
    <div className="space-y-6">
      {showForm && (
  <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]">
    <h2 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white">
      Add New User
    </h2>
{error && (
  <p className="mb-4 text-sm text-red-500">
    {error}
  </p>
)}
<div className="grid grid-cols-1 gap-5 md:grid-cols-2">
  <div>
    <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
      Full Name
    </label>
    <input
      type="text"
      value={formData.full_name}
      onChange={(e) =>
  setFormData({ ...formData, full_name: e.target.value })
}
      placeholder="Enter full name"
      className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-white"
    />
  </div>

  <div>
  <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
    Display Name
  </label>
  <input
    type="text"
    value={formData.display_name}
    onChange={(e) =>
      setFormData({ ...formData, display_name: e.target.value })
    }
    placeholder="Enter display name"
    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-white"
  />
</div>

<div className="md:col-span-2">
  <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
    Email
  </label>
  <input
    type="email"
    name="new-user-email"
    autoComplete="off"
    value={formData.email}
    onChange={(e) =>
      setFormData({ ...formData, email: e.target.value })
    }
    placeholder="Enter email address"
    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-white"
   />
</div>

<div>
    <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
      Position
    </label>
    <input
      type="text"
      name="position"
      autoComplete="organization-title"
      value={formData.position}
      onChange={(e) =>
  setFormData({ ...formData, position: e.target.value })
}
      placeholder="Enter job position"
      className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-white"
    />
  </div>

  <div>
    <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
      Role
    </label>
    <select
      className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-white"
      value={formData.role}
      onChange={(e) =>
        setFormData({ ...formData, role: e.target.value })
      }
    >
      <option value="staff">Staff</option>
      <option value="pegawai_sains">Pegawai Sains</option>
      <option value="pakar_patologi">Pakar Patologi</option>
      <option value="super_admin">Super Admin</option>
    </select>
  </div>

    {!editingUserId && (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
        Temporary Password
      </label>
      <input
        type="password"
        value={formData.password}
        onChange={(e) =>
          setFormData({ ...formData, password: e.target.value })
        }
        placeholder="Enter temporary password"
        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-white"
      />
    </div>
  )}
</div>

    <div className="mt-5 flex gap-3">
  <button
    type="button"
    onClick={editingUserId ? handleUpdateUser : handleCreateUser}
    disabled={saving}
    className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600 disabled:opacity-50"
  >
    {saving
      ? "Saving..."
      : editingUserId
        ? "Save Changes"
        : "Create User"}
  </button>
    </div>

    <button
        type="button"
        onClick={() => {
             setShowForm(false);
              setEditingUserId(null);
        }}
        className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-700 dark:border-gray-700 dark:text-gray-300"
    >
      Cancel
    </button>
  </div>
)}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800 dark:text-white">
            User Management
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Manage user accounts, positions and access roles for AnaPath JPMP.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600"
        >
          + Add New User
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="border-b border-gray-200 px-5 py-4 dark:border-gray-800">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
            User Accounts ({users.length})
          </h2>
        </div>

        {loading ? (
          <p className="p-6 text-sm text-gray-500">Loading users...</p>
        ) : error ? (
          <p className="p-6 text-sm text-red-500">{error}</p>
        ) : users.length === 0 ? (
          <p className="p-6 text-sm text-gray-500">
            No user accounts found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left">
              <thead className="bg-gray-50 dark:bg-white/[0.02]">
                <tr className="text-sm text-gray-500 dark:text-gray-400">
                  <th className="px-5 py-3 font-medium">Full Name</th>
                  <th className="px-5 py-3 font-medium">Display Name</th>
                  <th className="px-5 py-3 font-medium">Email</th>
                  <th className="px-5 py-3 font-medium">Position</th>
                  <th className="px-5 py-3 font-medium">Role</th>
                  <th className="px-5 py-3 font-medium">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                {users.map((user) => (
                  <tr key={user.id} className="text-sm">
                    <td className="px-5 py-4 font-medium text-gray-800 dark:text-white">
                      {user.full_name}
                    </td>
                    <td className="px-5 py-4 text-gray-500 dark:text-gray-400">
                      {user.display_name || "-"}
                    </td>
                    <td className="px-5 py-4 text-gray-500 dark:text-gray-400">
                      {user.email || "-"}
                    </td>
                    <td className="px-5 py-4 text-gray-500 dark:text-gray-400">
                      {user.position || "-"}
                    </td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700 dark:bg-purple-500/10 dark:text-purple-400">
                        {roleLabels[user.role] || user.role}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                         <button
                            type="button"
                            onClick={() => handleEditUser(user)}
                            className="text-sm font-medium text-blue-600 hover:text-blue-700"
                         >
                            Edit
                        </button>

                        <button
                            type="button"
                            onClick={() => handleDeleteUser(user.id)}
                            className="text-sm font-medium text-red-600 hover:text-red-700"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
