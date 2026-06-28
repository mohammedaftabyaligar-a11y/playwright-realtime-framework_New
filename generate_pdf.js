const fs = require('fs');
const PDFDocument = require('pdfkit');

const inputFile = process.argv[2] || 'Playwright_POM_Jenkins_Interview_Guide.md';
const outputFile = process.argv[3] || 'Playwright_POM_Jenkins_Interview_Guide.pdf';

const text = fs.readFileSync(inputFile, 'utf8');
const doc = new PDFDocument({ margin: 50, size: 'A4' });
const stream = fs.createWriteStream(outputFile);
doc.pipe(stream);

doc.font('Times-Bold').fontSize(22).text('Playwright Page Object Model + Jenkins Interview Guide', {
  align: 'center',
});
doc.moveDown(1);

const lines = text.split(/\r?\n/);
let currentIndent = 0;

const renderLine = (line) => {
  if (!line.trim()) {
    doc.moveDown(0.4);
    return;
  }

  const headingMatch = line.match(/^(#{1,6})\s+(.*)$/);
  if (headingMatch) {
    const level = headingMatch[1].length;
    const content = headingMatch[2].trim();
    const sizes = [20, 18, 16, 14, 12, 12];
    const bold = level <= 3;
    doc.moveDown(0.5);
    doc.font(bold ? 'Times-Bold' : 'Times-Bold').fontSize(sizes[level - 1]);
    doc.text(content, { paragraphGap: 2 });
    doc.moveDown(0.2);
    return;
  }

  const bulletMatch = line.match(/^\s*([-*+]\s+)(.*)$/);
  if (bulletMatch) {
    const content = bulletMatch[2].trim();
    doc.font('Times-Roman').fontSize(11).text('• ' + content, {
      indent: 20,
      paragraphGap: 1,
      continued: false,
    });
    return;
  }

  const numberMatch = line.match(/^\s*(\d+\.\s+)(.*)$/);
  if (numberMatch) {
    const num = numberMatch[1].trim();
    const content = numberMatch[2].trim();
    doc.font('Times-Roman').fontSize(11).text(num + content, {
      indent: 20,
      paragraphGap: 1,
    });
    return;
  }

  doc.font('Times-Roman').fontSize(11).text(line.trim(), {
    paragraphGap: 1,
    lineGap: 2,
  });
};

for (const line of lines) {
  renderLine(line);
}

doc.end();
stream.on('finish', () => {
  console.log(`Generated ${outputFile}`);
});
