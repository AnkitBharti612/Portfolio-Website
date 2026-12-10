// Pulls personal profile, projects, skills, experience, and education from `src/data/portfolioData.js`
import { EDUCATION, EXPERIENCE, PROFILE, PROJECTS, SKILL_GROUPS } from '../data/portfolioData';

/**
 * Converts text into ASCII-safe PDF literal content using WinAnsi octal escapes
 * for typography characters (`•`, `—`, `–`, `·`) so the generated PDF stream
 * stays 100% single-byte ASCII while rendering crisp native symbols.
 */
function escapePdfText(input) {
  let out = '';
  for (const char of input) {
    if (char === '\\') {
      out += '\\\\';
    } else if (char === '(') {
      out += '\\(';
    } else if (char === ')') {
      out += '\\)';
    } else if (char === '\u2022') {
      // WinAnsi bullet `•` (0x95)
      out += '\\225';
    } else if (char === '\u2014') {
      // WinAnsi em-dash `—` (0x97)
      out += '\\227';
    } else if (char === '\u2013') {
      // WinAnsi en-dash `–` (0x96)
      out += '\\226';
    } else if (char === '\u00B7') {
      // WinAnsi middle dot `·` (0xB7)
      out += '\\267';
    } else if (char >= ' ' && char <= '~') {
      out += char;
    } else {
      out += ' ';
    }
  }
  return out;
}

/**
 * Approximates Helvetica / Helvetica-Bold string width in PDF points so
 * right-aligned dates and inline colored segments align accurately.
 */
function estimateTextWidth(text, size, bold = false) {
  let units = 0;
  for (const ch of text) {
    if (ch === 'i' || ch === 'l' || ch === 'I' || ch === '.' || ch === ',' || ch === ':' || ch === ';') {
      units += 0.28;
    } else if (ch === ' ' || ch === '|' || ch === '\'' || ch === 'j' || ch === 't' || ch === 'f' || ch === 'r') {
      units += 0.31;
    } else if (ch === 'W' || ch === 'M' || ch === 'm' || ch === 'w' || ch === '\u2014') {
      units += 0.82;
    } else if (ch >= 'A' && ch <= 'Z') {
      units += 0.68;
    } else if (ch >= '0' && ch <= '9') {
      units += 0.56;
    } else {
      units += 0.53;
    }
  }
  return units * size * (bold ? 1.09 : 1);
}

/**
 * Word-wraps a paragraph to fit within `maxWidthPt` PDF points.
 */
function wrapTextToWidth(text, maxWidthPt, size, bold = false) {
  const words = text.trim().split(/\s+/);
  const lines = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (!current || estimateTextWidth(candidate, size, bold) <= maxWidthPt) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines;
}

/**
 * Strips protocol and leading `www.` for clean single-line resume links.
 */
function formatDisplayUrl(url) {
  return url.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/+$/, '');
}

/**
 * Generates a single-page editorial PDF matching the portfolio's emerald-accented
 * resume layout (Header, Summary, Technical Skills, Technical Experience,
 * Projects, Education, and Footer).
 */
export function createPdfBinary() {
  const pageWidth = 612;
  const pageHeight = 792;
  const marginX = 46;
  const rightX = pageWidth - marginX;
  const contentWidth = pageWidth - marginX * 2;
  const minContentY = 60;

  // Brand palette (RGB 0..1)
  const DARK = '0.09 0.10 0.11';
  const BODY = '0.24 0.25 0.28';
  const MUTED = '0.42 0.44 0.48';
  const EMERALD = '0.02 0.47 0.34';
  const RULE_STRONG = '0.78 0.82 0.80';
  const RULE_SUBTLE = '0.86 0.88 0.87';

  const ops = [];
  let y = pageHeight - 48;

  const drawText = (text, x, yPos, size, { bold = false, color = DARK } = {}) => {
    if (!text) return;
    ops.push('BT');
    ops.push(`${bold ? '/F2' : '/F1'} ${size} Tf`);
    ops.push(`${color} rg`);
    ops.push(`1 0 0 1 ${x.toFixed(1)} ${yPos.toFixed(1)} Tm`);
    ops.push(`(${escapePdfText(text)}) Tj`);
    ops.push('ET');
  };

  const drawRightText = (text, yPos, size, options = {}) => {
    const width = estimateTextWidth(text, size, options.bold);
    drawText(text, rightX - width, yPos, size, options);
  };

  const drawRule = (yPos, color = RULE_SUBTLE, thickness = 0.65) => {
    ops.push(`${color} RG ${thickness} w ${marginX} ${yPos.toFixed(1)} m ${rightX} ${yPos.toFixed(1)} l S`);
  };

  const drawSectionHeading = (title) => {
    y -= 6;
    drawText(title, marginX, y, 9.5, { bold: true, color: EMERALD });
    y -= 5;
    drawRule(y, RULE_STRONG, 0.75);
    y -= 13;
  };

  // --- 1. HEADER ---
  drawText(PROFILE.name, marginX, y, 21, { bold: true, color: DARK });
  y -= 16;

  drawText(
    `${PROFILE.role} \u2014 Data Structures & Algorithms, Web Programming & SQL`,
    marginX,
    y,
    10,
    { bold: true, color: EMERALD }
  );
  y -= 14;

  const contactParts = [
    PROFILE.location.includes('India') ? 'India' : PROFILE.location,
    PROFILE.email,
    formatDisplayUrl(PROFILE.githubUrl),
    formatDisplayUrl(PROFILE.linkedinUrl),
  ];
  drawText(contactParts.join('  |  '), marginX, y, 8.6, { color: BODY });
  y -= 10;
  drawRule(y, RULE_SUBTLE, 0.7);
  y -= 12;

  // --- 2. SUMMARY ---
  drawSectionHeading('SUMMARY');
  const summaryLines = wrapTextToWidth(PROFILE.subheadline, contentWidth, 9.2);
  for (const line of summaryLines) {
    drawText(line, marginX, y, 9.2, { color: BODY });
    y -= 12.5;
  }
  y -= 2;

  // --- 3. TECHNICAL SKILLS (2-column grid) ---
  drawSectionHeading('TECHNICAL SKILLS');
  const skillLabelX = marginX;
  const maxSkillLabelWidth = Math.max(
    ...SKILL_GROUPS.map((group) => estimateTextWidth(group.title, 8.9, true))
  );
  const skillValueX = marginX + Math.max(128, Math.ceil(maxSkillLabelWidth) + 16);
  const skillValueWidth = rightX - skillValueX;

  for (const group of SKILL_GROUPS) {
    const label = group.title;
    const itemsText = group.items.map((item) => item.name).join(', ');
    const wrapped = wrapTextToWidth(itemsText, skillValueWidth, 8.9);

    drawText(label, skillLabelX, y, 8.9, { bold: true, color: DARK });
    wrapped.forEach((line, idx) => {
      drawText(line, skillValueX, y - idx * 11.5, 8.9, { color: BODY });
    });
    y -= Math.max(1, wrapped.length) * 11.5 + 3.5;
  }
  y -= 2;

  // --- 4. TECHNICAL EXPERIENCE ---
  drawSectionHeading('TECHNICAL EXPERIENCE');
  for (const exp of EXPERIENCE) {
    if (y < minContentY + 36) break;

    const headerLeft = `${exp.role}  \u00B7  ${exp.organization}`;
    const maxTitleWidth = contentWidth - estimateTextWidth(exp.period, 8.6) - 14;
    const titleLines = wrapTextToWidth(headerLeft, maxTitleWidth, 9.6, true);

    drawRightText(exp.period, y, 8.6, { color: MUTED });
    titleLines.forEach((line, idx) => {
      drawText(line, marginX, y - idx * 12, 9.6, { bold: true, color: DARK });
    });
    y -= titleLines.length * 12 + 1;

    for (const outcome of exp.outcomes.slice(0, 2)) {
      if (y < minContentY + 18) break;
      const bulletLines = wrapTextToWidth(outcome, contentWidth - 14, 8.8);
      bulletLines.forEach((line, idx) => {
        if (idx === 0) {
          drawText('\u2022', marginX + 3, y, 8.8, { color: BODY });
        }
        drawText(line, marginX + 13, y, 8.8, { color: BODY });
        y -= 11.2;
      });
    }
    y -= 4;
  }

  // --- 5. PROJECTS ---
  if (y > minContentY + 54) {
    drawSectionHeading('PROJECTS');
    for (const project of PROJECTS.slice(0, 4)) {
      if (y < minContentY + 34) break;

      const yearWidth = estimateTextWidth(project.year, 8.6);
      const titleText = project.title;
      const techText = project.techStack.slice(0, 5).join(', ');
      const titleWidth = estimateTextWidth(titleText, 9.5, true);
      const sepX = marginX + titleWidth + 8;
      const sepWidth = estimateTextWidth('|', 8.8);
      const techX = sepX + sepWidth + 8;

      drawText(titleText, marginX, y, 9.5, { bold: true, color: DARK });
      if (techX + estimateTextWidth(techText, 8.6, true) < rightX - yearWidth - 12) {
        drawText('|', sepX, y, 8.8, { color: MUTED });
        drawText(techText, techX, y, 8.6, { bold: true, color: EMERALD });
      }
      drawRightText(project.year, y, 8.6, { color: MUTED });
      y -= 12.5;

      const summaryBullet = wrapTextToWidth(project.shortDescription, contentWidth - 14, 8.7);
      summaryBullet.forEach((line, idx) => {
        if (y < minContentY + 14) return;
        if (idx === 0) {
          drawText('\u2022', marginX + 3, y, 8.7, { color: BODY });
        }
        drawText(line, marginX + 13, y, 8.7, { color: BODY });
        y -= 11;
      });
      y -= 3.5;
    }
  }

  // --- 6. EDUCATION ---
  if (y > minContentY + 34) {
    drawSectionHeading('EDUCATION');
    const primaryEdu = EDUCATION[0];
    if (primaryEdu) {
      const eduHeader = `${primaryEdu.degree}  \u00B7  ${primaryEdu.institution}`;
      const maxEduWidth = contentWidth - estimateTextWidth(primaryEdu.period, 8.6) - 14;
      const eduLines = wrapTextToWidth(eduHeader, maxEduWidth, 9.5, true);

      drawRightText(primaryEdu.period, y, 8.6, { color: MUTED });
      eduLines.forEach((line, idx) => {
        drawText(line, marginX, y - idx * 12, 9.5, { bold: true, color: DARK });
      });
      y -= eduLines.length * 12 + 1;

      const detailLines = wrapTextToWidth(primaryEdu.details, contentWidth, 8.7);
      for (const line of detailLines) {
        if (y < minContentY) break;
        drawText(line, marginX, y, 8.7, { color: BODY });
        y -= 11;
      }
    }
  }

  // --- 7. FOOTER ---
  drawRule(42, RULE_SUBTLE, 0.6);
  drawText(`${PROFILE.name} \u2014 Resume`, marginX, 28, 8.2, { color: MUTED });
  drawRightText('Page 1 of 1', 28, 8.2, { color: MUTED });

  const contentStream = ops.join('\n');

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n`,
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n',
    `6 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new TextEncoder().encode(pdf);
}

export function downloadResumePdf() {
  const bytes = createPdfBinary();
  const blob = new Blob([bytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.style.display = 'none';
  anchor.rel = 'noopener';
  // Automatically builds the PDF filename from `PROFILE.name` in `src/data/portfolioData.js`
  const safeName = PROFILE.name.trim().replace(/\s+/g, '_');
  anchor.download = safeName ? `${safeName}_Resume.pdf` : 'Resume.pdf';
  document.body.appendChild(anchor);
  anchor.click();
  // Defer cleanup so browsers finish reading the blob before revoking it
  window.setTimeout(() => {
    if (anchor.parentNode) {
      anchor.parentNode.removeChild(anchor);
    }
    URL.revokeObjectURL(url);
  }, 60000);
}
