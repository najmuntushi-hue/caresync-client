"use client";
import { toast } from "sonner";
import { api } from "@/lib/api";

export default function AttendanceToggle({ a, reload }) {
  async function toggle() {
    try {
      await api(`/api/appointments/${a._id}/attendance`, { method: "PATCH", body: JSON.stringify({ attended: !a.attended }) });
      toast.success(a.attended ? "Attendance cleared" : "Marked as attended");
      reload();
    } catch (err) { toast.error(err.message); }
  }
  return (
    <button onClick={toggle} className="mt-2 block text-sm font-semibold text-slate-600">
      {a.attended ? "Attended (undo)" : "Mark attended"}
    </button>
  );
}
