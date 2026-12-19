"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";

export default function Profile() {
  const [form, setForm] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const input = "w-full rounded-lg border bg-white p-3";

  useEffect(() => {
    api("/api/auth/me").then(setForm).catch((e) => setError(e.message));
  }, []);

  async function upload(e) {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) return toast.error("Image must be under 2 MB");
    const key = process.env.NEXT_PUBLIC_IMGBB_KEY;
    if (!key) return toast.error("Image upload is not configured");
    const body = new FormData();
    body.append("image", file);
    try {
      const res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, { method: "POST", body });
      const data = await res.json();
      if (!res.ok || !data.data?.url) throw new Error("Upload failed");
      setForm({ ...form, image: data.data.url });
      toast.success("Photo uploaded. Press Save to keep it.");
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function save(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const u = await api("/api/auth/me", {
        method: "PATCH",
        body: JSON.stringify({ name: form.name, bio: form.bio || "", phone: form.phone || "", regNo: form.regNo || "", image: form.image || "" }),
      });
      const stored = JSON.parse(localStorage.getItem("caresync"));
      stored.user = { ...stored.user, name: u.name, image: u.image };
      localStorage.setItem("caresync", JSON.stringify(stored));
      toast.success("Profile updated");
    } catch (err) {
      toast.error(err.message);
    }
    setBusy(false);
  }

  if (error) return <p className="p-10 text-center text-red-600">{error}</p>;
  if (!form) return <p className="p-10 text-center">Loading...</p>;

  return (
    <form onSubmit={save} className="mx-auto max-w-md space-y-4 px-4 py-10">
      <h1 className="text-2xl font-bold">Profile Settings</h1>
      <div className="flex items-center gap-4">
        {form.image
          ? <img src={form.image} alt="Profile" className="h-20 w-20 rounded-full object-cover" />
          : <span className="grid h-20 w-20 place-items-center rounded-full bg-teal-100 text-2xl">{form.name?.[0]}</span>}
        <input type="file" accept="image/*" onChange={upload} className="text-sm" />
      </div>
      <input value={form.name || ""} onChange={(e) => setForm({ ...form, name: e.target.value })} required placeholder="Name" className={input} />
      <input value={form.email} disabled className={`${input} bg-slate-100`} />
      {form.role === "operator" && <input value={form.regNo || ""} onChange={(e) => setForm({ ...form, regNo: e.target.value })} placeholder="Medical registration number" className={input} />}
      <input value={form.phone || ""} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone number" className={input} />
      <textarea value={form.bio || ""} onChange={(e) => setForm({ ...form, bio: e.target.value })} rows="4" placeholder="Short bio" className={input} />
      <button disabled={busy} className="w-full rounded-lg bg-teal-700 p-3 font-semibold text-white">{busy ? "Saving..." : "Save changes"}</button>
    </form>
  );
}

