"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/api";

export default function DemoGateway() {
  const router = useRouter();
  const [tran, setTran] = useState("");
  const [appt, setAppt] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("tran") || "";
    setTran(t);
    api("/api/appointments")
      .then((list) => {
        const found = list.find((a) => a.transactionId === t && a.paymentStatus === "Unpaid");
        if (found) setAppt(found); else setError("No pending payment found for this link.");
      })
      .catch((e) => setError(e.message));
  }, []);

  async function finish(outcome) {
    setBusy(true);
    try {
      const data = await api("/api/payment/demo/complete", { method: "POST", body: JSON.stringify({ tran, outcome }) });
      router.push(`/payment/${data.outcome}`);
    } catch (err) {
      toast.error(err.message);
      setBusy(false);
    }
  }

  if (error) return <p className="p-10 text-center text-red-600">{error}</p>;
  if (!appt) return <p className="p-10 text-center">Loading...</p>;

  return (
    <section className="mx-auto max-w-md px-4 py-12">
      <p className="mb-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
        Sandbox payment simulation. No real money is used. This page stands in for the SSLCommerz sandbox checkout.
      </p>
      <div className="space-y-2 rounded-xl border bg-white p-6">
        <h1 className="text-xl font-bold">Confirm payment</h1>
        <p>Doctor: {appt.doctorId?.name}</p>
        <p>Slot: {appt.slotId?.date}, {appt.slotId?.start} - {appt.slotId?.end}</p>
        <p>Transaction: {appt.transactionId}</p>
        <p className="text-2xl font-bold text-teal-700">BDT {appt.fee}</p>
        <div className="grid gap-3 pt-3">
          <button disabled={busy} onClick={() => finish("success")} className="rounded-lg bg-teal-700 p-3 font-semibold text-white">Pay BDT {appt.fee}</button>
          <button disabled={busy} onClick={() => finish("fail")} className="rounded-lg border p-3">Simulate failed payment</button>
          <button disabled={busy} onClick={() => finish("cancel")} className="rounded-lg border p-3">Cancel</button>
        </div>
      </div>
    </section>
  );
}
