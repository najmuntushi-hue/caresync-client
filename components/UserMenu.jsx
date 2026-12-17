"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";

export default function UserMenu() {
  const [user, setUser] = useState(null);
  useEffect(() => {
    try { setUser(JSON.parse(localStorage.getItem("caresync"))?.user || null); } catch {}
  }, []);

  function logout() {
    localStorage.removeItem("caresync");
    setUser(null);
    toast.success("Logged out");
  }

  if (!user) return (
    <div className="flex gap-3 text-sm font-semibold">
      <Link href="/login" className="rounded-lg px-4 py-2 text-teal-700">Login</Link>
      <Link href="/register" className="rounded-lg bg-teal-700 px-4 py-2 text-white">Register</Link>
    </div>
  );
  return (
    <details className="relative text-sm">
      <summary className="flex cursor-pointer items-center gap-2 font-semibold">
        {user.image ? <img src={user.image} alt="" className="h-8 w-8 rounded-full object-cover" /> : <span className="grid h-8 w-8 place-items-center rounded-full bg-teal-100">{user.name[0]}</span>}
        {user.name}
        <span className="rounded bg-teal-50 px-2 text-xs text-teal-700">{user.role}</span>
      </summary>
      <div className="absolute right-0 z-10 mt-2 flex w-48 flex-col gap-3 rounded-lg border bg-white p-4 shadow">
        <Link href={`/dashboard/${user.role}`}>Dashboard</Link>
        <Link href={`/dashboard/${user.role}`}>My Appointments</Link>
        <Link href="/profile">Profile Settings</Link>
        <button onClick={logout} className="text-left text-red-600">Logout</button>
      </div>
    </details>
  );
}
