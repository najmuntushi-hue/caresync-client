"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";

export default function AdminUsers() {
  const [users, setUsers] = useState(null);

  useEffect(() => {
    api("/api/admin/users").then(setUsers).catch((e) => toast.error(e.message));
  }, []);

  async function setRole(id, role) {
    try {
      const u = await api(`/api/admin/users/${id}/role`, { method: "PATCH", body: JSON.stringify({ role }) });
      setUsers((list) => list.map((x) => (x._id === id ? u : x)));
      toast.success("Role updated");
    } catch (e) { toast.error(e.message); }
  }

  return (
    <div>
      <h2 className="mb-4 text-2xl font-bold">User Roles</h2>
      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50"><tr><th className="p-3">Name</th><th className="p-3">Email</th><th className="p-3">Role</th></tr></thead>
          <tbody>
            {users === null && <tr><td colSpan="3" className="p-3">Loading...</td></tr>}
            {users?.length === 0 && <tr><td colSpan="3" className="p-3 text-slate-500">No users yet.</td></tr>}
            {users?.map((u) => (
              <tr key={u._id} className="border-t">
                <td className="p-3">{u.name}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3">
                  <select value={u.role} onChange={(e) => setRole(u._id, e.target.value)} className="rounded border bg-white p-1">
                    <option value="patient">patient</option>
                    <option value="operator">operator</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
