import jsPDF from 'jspdf';

export const generateReportCard = (marks) => {
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text('Student Report Card', 20, 20);
  let y = 35;
  marks.forEach((m, index) => {
    doc.text(`${index + 1}. ${m.subject}: ${m.marks}`, 20, y);
    y += 10;
  });
  doc.save('report-card.pdf');
};
