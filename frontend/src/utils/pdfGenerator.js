import jsPDF from 'jspdf';

// Client-side PDF export for simple cases (property brochure, quick report).
// For the official visiting-card PDF and formal reports, prefer the backend
// pdfService (server-generated, consistent branding) — see services docs.
export function exportTableToPDF(title, columns, rows, filename = 'report.pdf') {
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text(title, 14, 18);

  let y = 30;
  doc.setFontSize(10);
  doc.text(columns.join('   |   '), 14, y);
  y += 8;
  rows.forEach((row) => {
    doc.text(row.join('   |   '), 14, y);
    y += 7;
  });

  doc.save(filename);
}
