"use client";
import Link from "next/link";
import { useParams } from "next/navigation";

const messages = {
  success: ["Payment successful", "Your appointment is confirmed."],
  fail: ["Payment failed", "No money was taken. You can try again from My Appointments."],
  cancel: ["Payment cancelled", "Your appointment is still pending. You can pay later."],
};

export default function PaymentResult() {
  const { status } = useParams();
  const [title, text] = messages[status] || messages.fail;
  return (
    <section className="mx-auto max-w-md px-4 py-20 text-center">
      <h1 className="mb-3 text-2xl font-bold">{title}</h1>
      <p className="mb-6 text-slate-600">{text}</p>
      <Link href="/dashboard/patient" className="rounded-lg bg-teal-700 px-5 py-3 font-semibold text-white">My Appointments</Link>
    </section>
  );
}
