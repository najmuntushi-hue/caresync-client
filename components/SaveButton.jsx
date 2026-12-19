"use client";
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { toast } from "sonner";
import { loadSaved, toggleSaved } from "@/lib/saved";

export default function SaveButton({ id }) {
  const [show, setShow] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let role;
    try { role = JSON.parse(localStorage.getItem("caresync"))?.user?.role; } catch {}
    if (role !== "patient") return;
    setShow(true);
    loadSaved().then((s) => setSaved(s.has(id)));
  }, [id]);

  async function click() {
    try {
      await toggleSaved(id, !saved);
      toast.success(saved ? "Removed from saved list" : "Saved to your list");
      setSaved(!saved);
    } catch (err) { toast.error(err.message); }
  }

  if (!show) return null;
  return (
    <button onClick={click} aria-label="Save specialist" className="rounded-lg border p-2">
      <Heart size={18} className={saved ? "fill-red-500 text-red-500" : ""} />
    </button>
  );
}
