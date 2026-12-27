import PDFDocument from "pdfkit";
import { readFileSync, writeFileSync } from "node:fs";
import { parseAbout } from "./src/parseAbout.ts";

const { employers, extras } = parseAbout(
  readFileSync("src/pages/about.md", "utf8"),
);
const pdf = new PDFDocument({
  size: "A4",
  margin: 42,
  bufferPages: true,
  info: { Title: "Alexandre Robin — CV", Author: "Alexandre Robin" },
});
const chunks = [];
pdf.on("data", (chunk) => chunks.push(chunk));
pdf.on("end", () => writeFileSync(process.argv[2], Buffer.concat(chunks)));

const green = "#245740";
const ink = "#20221f";
const left = 42;
const right = pdf.page.width - left;
function heading(label) {
  const y = pdf.y + 13;
  pdf.moveTo(left, y).lineTo(right, y).lineWidth(0.5).stroke("#9da99f");
  pdf
    .fillColor(green)
    .font("Times-Italic")
    .fontSize(21)
    .text(label, left, y + 8);
}

pdf.fillColor(ink).font("Times-Roman").fontSize(38).text("Alexandre Robin");
pdf
  .font("Helvetica")
  .fontSize(13)
  .text("Associate Producer at Ubisoft Paris", left, 87);
pdf.fillColor(green).fontSize(10);
pdf.text("hello@alexandrerobin.fr", left, 112, {
  link: "mailto:hello@alexandrerobin.fr",
});
pdf.text("alexandrerobin.fr", 240, 112, {
  link: "https://alexandrerobin.fr/about/",
});
pdf.text("linkedin.com/in/robinalexandre", 412, 112, {
  link: "https://www.linkedin.com/in/robinalexandre/",
});

for (const employer of employers) {
  heading(employer.name);
  for (const role of employer.roles) {
    const y = pdf.y + 8;
    pdf
      .font("Helvetica")
      .fontSize(10)
      .fillColor(green)
      .text(role.period, left, y + 2);
    pdf
      .font("Helvetica-Bold")
      .fontSize(12)
      .fillColor(ink)
      .text(role.position, 174, y);
    pdf
      .font("Times-Roman")
      .fontSize(11.5)
      .text(
        role.body.trim().replaceAll("*", "").replaceAll("\n\n", " "),
        174,
        pdf.y + 4,
        { width: right - 174, lineGap: 1.5 },
      );
  }
}
const education = extras.find((section) => section.id === "education");
heading(education.title);
pdf
  .font("Times-Roman")
  .fontSize(12)
  .fillColor(ink)
  .text(
    education.body.trim().replaceAll("**", "").replaceAll("\n\n", "   /   "),
    left,
    pdf.y + 4,
  );
heading("Selected writing");
const interests = extras.find((section) => section.id === "beyond-work");
for (const [, title, url] of interests.body.matchAll(
  /\[([^\]]+)\]\((\/article\/[^)]+)\)/g,
)) {
  pdf
    .font("Helvetica")
    .fontSize(10.5)
    .text(title[0].toUpperCase() + title.slice(1), left, pdf.y + 5, {
      link: "https://alexandrerobin.fr" + url,
      underline: true,
    });
}
if (pdf.bufferedPageRange().count !== 1 || pdf.y > pdf.page.height - 35) {
  throw new Error(
    "CV exceeds one A4 page. Shorten the About copy before publishing.",
  );
}
pdf.end();
