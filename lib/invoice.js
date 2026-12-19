export async function downloadInvoice(a) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF();
  const fee = Number(a.fee) || 0;
  let y = 46;
  const row = (label, value) => {
    doc.setFont("helvetica", "bold");
    doc.text(label, 20, y);
    doc.setFont("helvetica", "normal");
    doc.text(String(value || "-"), 85, y);
    y += 8;
  };
  const heading = (text) => {
    y += 4;
    doc.setFont("helvetica", "bold");
    doc.setTextColor(15, 118, 110);
    doc.text(text, 20, y);
    doc.setTextColor(0);
    y += 8;
  };

  doc.setFontSize(20);
  doc.setTextColor(15, 118, 110);
  doc.text("CareSync", 20, 22);
  doc.setFontSize(12);
  doc.setTextColor(0);
  doc.text("Consultation Invoice", 20, 30);
  doc.line(20, 34, 190, 34);

  row("Invoice no", a.transactionId);
  row("Date", new Date(a.updatedAt).toLocaleString());
  heading("Patient");
  row("Name", a.patientId?.name);
  heading("Doctor");
  row("Name", a.doctorId?.name);
  row("Department", a.doctorId?.department);
  row("Clinic", a.doctorId?.clinic);
  row("Registration no", a.doctorId?.regNo || "Not provided");
  heading("Appointment");
  row("Date", a.slotId?.date);
  row("Time", a.slotId ? `${a.slotId.start} - ${a.slotId.end}` : "-");
  row("Mode", a.slotId?.mode);
  heading("Fee breakdown");
  row("Consultation fee", `BDT ${fee}`);
  row("Platform fee", "BDT 0");
  row("Tax", "BDT 0");
  row("Total paid", `BDT ${fee}`);
  heading("Payment");
  row("Status", a.paymentStatus === "Paid" ? "Paid (confirmed)" : a.paymentStatus);
  row("Transaction id", a.transactionId);
  doc.setFontSize(9);
  doc.text("Payment made through the CareSync sandbox. This invoice is for demonstration.", 20, 280);

  doc.save(`caresync-invoice-${a.transactionId}.pdf`);
}
