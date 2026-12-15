import {
  CORE_SKILLS,
  EDUCATION,
  INTERNSHIPS,
  PROFILE,
  PROJECTS,
} from '../data/portfolioData';

/**
 * Generates and downloads a clean PDF resume for Swathi R
 * using only verified details provided in portfolioData.js.
 */
export async function downloadResumePdf() {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 48;
  const contentWidth = pageWidth - margin * 2;
  let y = 56;

  const addSectionHeader = (title) => {
    y += 10;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(80, 0, 202);
    doc.text(title.toUpperCase(), margin, y);
    y += 6;
    doc.setDrawColor(124, 58, 237);
    doc.setLineWidth(1);
    doc.line(margin, y, pageWidth - margin, y);
    y += 16;
  };

  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(24);
  doc.setTextColor(13, 17, 22);
  doc.text(PROFILE.name, margin, y);
  y += 20;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(60, 70, 85);
  doc.text(
    `${EDUCATION.degree} — Specialization: ${EDUCATION.specialization}`,
    margin,
    y
  );
  y += 15;
  doc.text(`${EDUCATION.institution} | CGPA: ${EDUCATION.cgpa}`, margin, y);
  y += 18;

  // Education
  addSectionHeader('Education');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(13, 17, 22);
  doc.text(EDUCATION.institution, margin, y);
  y += 15;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(45, 55, 72);
  doc.text(
    `${EDUCATION.degree} (Specialization: ${EDUCATION.specialization})`,
    margin,
    y
  );
  y += 14;
  doc.text(`CGPA: ${EDUCATION.cgpa}`, margin, y);
  y += 16;

  // Technical Skills
  addSectionHeader('Technical Skills');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(45, 55, 72);
  doc.text(CORE_SKILLS.join('  •  '), margin, y);
  y += 18;

  // Internships
  addSectionHeader('Internships');
  INTERNSHIPS.forEach((item) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(13, 17, 22);
    doc.text(`${item.company} — ${item.role}`, margin, y);
    y += 14;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(55, 65, 81);
    const wrapped = doc.splitTextToSize(item.summary, contentWidth);
    doc.text(wrapped, margin, y);
    y += wrapped.length * 13 + 10;
  });

  // Projects
  addSectionHeader('Projects');
  PROJECTS.forEach((project) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(13, 17, 22);
    doc.text(`${project.title} (${project.tags.join(', ')})`, margin, y);
    y += 14;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(55, 65, 81);
    const wrapped = doc.splitTextToSize(project.summary, contentWidth);
    doc.text(wrapped, margin, y);
    y += wrapped.length * 13 + 10;
  });

  doc.save('Swathi_R_Resume.pdf');
}
