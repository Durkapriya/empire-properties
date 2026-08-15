const PDFDocument = require('pdfkit');
const QRCode = require('qrcode');

/**
 * Generates a digital visiting card PDF for an employee and streams it
 * to the given writable stream (e.g. an HTTP response).
 */
async function generateVisitingCardPDF(employee, res) {
  const doc = new PDFDocument({ size: [350, 200], margin: 20 });
  doc.pipe(res);

  const qrDataUrl = await QRCode.toDataURL(
    `BEGIN:VCARD\nFN:${employee.name}\nTEL:${employee.phone}\nEMAIL:${employee.email}\nEND:VCARD`
  );
  const qrImage = qrDataUrl.split(',')[1];

  doc.fontSize(16).fillColor('#1E3A5F').text(employee.name, 20, 20);
  doc.fontSize(10).fillColor('#333').text(employee.designation, 20, 42);
  doc.fontSize(9).text(employee.phone, 20, 70);
  doc.text(employee.email, 20, 84);
  doc.image(Buffer.from(qrImage, 'base64'), 250, 20, { width: 70 });

  doc.end();
}

/**
 * Generates a PDF report (revenue / sales / performance) from tabular data.
 */
function generateReportPDF({ title, columns, rows }, res) {
  const doc = new PDFDocument({ margin: 40 });
  doc.pipe(res);

  doc.fontSize(18).fillColor('#1E3A5F').text(title, { align: 'center' });
  doc.moveDown();

  const colWidth = 500 / columns.length;
  columns.forEach((col, i) => doc.fontSize(10).text(col, 40 + i * colWidth, doc.y, { continued: i < columns.length - 1 }));
  doc.moveDown();

  rows.forEach((row) => {
    row.forEach((cell, i) => doc.fontSize(9).text(String(cell), 40 + i * colWidth, doc.y, { continued: i < row.length - 1 }));
    doc.moveDown(0.5);
  });

  doc.end();
}

module.exports = { generateVisitingCardPDF, generateReportPDF };
