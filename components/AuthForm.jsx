"use client";
import { useState } from "react";
import { toast } from "sonner";
import GoogleButton from "./GoogleButton";

export default function AuthForm({ register }) {
  const [role, setRole] = useState("patient");
  const [busy, setBusy] = useState(false);
  const input = "w-full rounded-lg border bg-white p-3";

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/${register ? "register" : "login"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(e.target))),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      localStorage.setItem("caresync", JSON.stringify(data));
      window.location.href = "/";
    } catch (err) {
      toast.error(err.message);
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="mx-auto my-12 max-w-md space-y-4 px-4">
      <h1 className="text-2xl font-bold">{register ? "Create account" : "Login"}</h1>
      {register && <input name="name" required placeholder="Full name" className={input} />}
      <input name="email" type="email" required placeholder="Email" className={input} />
      <input name="password" type="password" required placeholder="Password" className={input} />
      {register && (
        <>
          <select name="role" value={role} onChange={(e) => setRole(e.target.value)} className={input}>
            <option value="patient">Patient</option>
            <option value="operator">Doctor / Operator</option>
          </select>
          <input name="image" type="url" placeholder="Profile image URL" className={input} />
          {role === "operator" && (
            <>
              <input name="department" required placeholder="Department, e.g. Cardiology" className={input} />
              <input name="location" required placeholder="City" className={input} />
              <input name="clinic" required placeholder="Clinic name" className={input} /><input name="regNo" required placeholder="Medical registration number (BMDC)" className={input} />
              <input name="fee" type="number" min="0" required placeholder="Fee (BDT)" className={input} />
            </>
          )}
        </>
      )}
      <button disabled={busy} className="w-full rounded-lg bg-teal-700 p-3 font-semibold text-white">
        {busy ? "Please wait..." : register ? "Register" : "Login"}
      </button>
      <GoogleButton />
    </form>
  );
}


