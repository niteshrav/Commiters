import { READINESS_DISCLAIMER, type ReadinessReport } from "./projectReadiness";

const winAnsiPunctuation = "€\0‚ƒ„…†‡ˆ‰Š‹Œ\0Ž\0\0‘’“”•–—˜™š›œ\0žŸ";

function pdfEscape(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)")
    // Octal escapes keep PDF stream lengths and object offsets byte-accurate.
    .replace(/[^\x20-\x7e]/gu, (character) => {
      const code = character.charCodeAt(0);
      const byte = code >= 160 && code <= 255 ? code : winAnsiPunctuation.indexOf(character) + 128;
      return byte >= 128 ? `\\${byte.toString(8)}` : "?";
    });
}

function wrap(value: string, width: number): string[] {
  const words = value.normalize("NFC").replace(/₹/g, "Rs.").split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > width && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines.length ? lines : [""];
}

export function buildReadinessPdf(report: ReadinessReport, answers: { question: string; answer: string }[]): Uint8Array {
  const sections = [
    "COMMITERS SOFTWARES",
    "Project Readiness Report",
    "",
    `Project: ${report.projectName}`,
    `Type: ${report.projectType}`,
    `Industry: ${report.industry}`,
    `Readiness score: ${report.score} / 100`,
    `Category: ${report.band.label}`,
    report.band.headline,
    READINESS_DISCLAIMER,
    "",
    "Assessment breakdown",
    ...report.categories.map(
      (category) => `${category.label}: ${category.earned} of ${category.applicableMax} applicable points (${category.percent}%)`,
    ),
    "",
    "Strengths",
    ...(report.strengths.length ? report.strengths.map((item) => `- ${item}`) : ["- None recorded from the completed answers."]),
    "",
    "Missing information",
    ...(report.gaps.length
      ? report.gaps.flatMap((gap) => [
          `- ${gap.missing} (${gap.priority})`,
          `Why it matters: ${gap.why}`,
          `What to prepare: ${gap.prepare}`,
          gap.timing === "blocks" ? "This blocks development planning." : "This can be decided during discovery.",
        ])
      : ["- No missing items were identified from the answers provided."]),
    "",
    "Recommended actions",
    ...report.actions,
    `Suggested next step: ${report.nextStep}`,
    "",
    "Client-provided details",
    ...answers.flatMap((item) => [`${item.question}`, item.answer, ""]),
  ];

  const lines = sections.flatMap((line) => wrap(line, 88));
  const pages: string[][] = [];
  const pageSize = 46;
  for (let index = 0; index < lines.length; index += pageSize) {
    pages.push(lines.slice(index, index + pageSize));
  }
  if (pages.length === 0) pages.push([""]);

  const objects: string[] = [];
  const pageObjectIds: number[] = [];
  let nextId = 3;
  const fontId = 3 + pages.length * 2;
  for (const page of pages) {
    const pageId = nextId;
    const contentId = nextId + 1;
    nextId += 2;
    pageObjectIds.push(pageId);
    const commands = [
      "0.07 0.16 0.32 rg",
      "0 760 612 32 re f",
      "1 1 1 rg",
      "BT /F1 11 Tf 48 770 Td (Commiters Softwares) Tj ET",
      "0.07 0.09 0.15 rg",
      "BT /F1 10 Tf 48 730 Td 14 TL",
      ...page.map((line, index) => (index === 0 ? `(${pdfEscape(line)}) Tj` : `T* (${pdfEscape(line)}) Tj`)),
      "ET",
    ];
    const stream = commands.join("\n");
    objects[contentId] = `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`;
    objects[pageId] =
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents ${contentId} 0 R /Resources << /Font << /F1 ${fontId} 0 R >> >> >>`;
  }
  objects[fontId] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>";
  objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  objects[2] = `<< /Type /Pages /Count ${pages.length} /Kids [${pageObjectIds.map((id) => `${id} 0 R`).join(" ")}] >>`;

  let body = "%PDF-1.4\n";
  const offsets = [0];
  for (let id = 1; id <= fontId; id += 1) {
    offsets[id] = body.length;
    body += `${id} 0 obj\n${objects[id]}\nendobj\n`;
  }
  const xref = body.length;
  body += `xref\n0 ${fontId + 1}\n`;
  body += "0000000000 65535 f \n";
  for (let id = 1; id <= fontId; id += 1) {
    body += `${String(offsets[id]).padStart(10, "0")} 00000 n \n`;
  }
  body += `trailer\n<< /Size ${fontId + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new TextEncoder().encode(body);
}

function pdfBlob(bytes: Uint8Array): Blob {
  const buffer = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(buffer).set(bytes);
  return new Blob([buffer], { type: "application/pdf" });
}

export function downloadReadinessPdf(report: ReadinessReport, answers: { question: string; answer: string }[]) {
  const bytes = buildReadinessPdf(report, answers);
  const blob = pdfBlob(bytes);
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const slug = report.projectName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "project";
  link.href = url;
  link.download = `commiters-project-readiness-${slug}.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
