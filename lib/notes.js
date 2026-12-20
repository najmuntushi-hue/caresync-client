export async function downloadNotes(a) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF();
  let y = 22;
  const block = (title, text) => {
    doc.setFont("helvetica", "bold");
    doc.text(title, 20, y);
    y += 7;
    doc.setFont("helvetica", "normal");
    const lines = doc.splitTextToSize(String(text || "-"), 170);
    doc.text(lines, 20, y);
    y += lines.length * 6 + 6;
  };
  doc.setFontSize(18);
  doc.setTextColor(15, 118, 110);
  doc.text("CareSync Consultation Notes", 20, y);
  doc.setTextColor(0);
  doc.setFontSize(11);
  y += 12;
  block("Patient", a.patientId?.name);
  block("Doctor", `${a.doctorId?.name || "-"} (${a.doctorId?.department || "-"})`);
  block("Appointment", a.slotId ? `${a.slotId.date}, ${a.slotId.start} - ${a.slotId.end}` : "-");
  block("Symptoms", a.symptoms);
  block("Prescription", a.prescription);
  block("Consultation notes", a.notes);
  doc.setFontSize(9);
  doc.text("This document does not replace professional medical advice.", 20, 280);
  doc.save(`caresync-notes-${a._id}.pdf`);
}
