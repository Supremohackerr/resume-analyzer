const { PdfReader } = require('pdfreader');
const mammoth = require('mammoth');

function extractPdfText(buffer) {
  return new Promise((resolve, reject) => {
    const rows = {};
    new PdfReader().parseBuffer(buffer, (err, item) => {
      if (err) {
        reject(err);
      } else if (!item) {
        const text = Object.keys(rows)
          .sort((a, b) => a - b)
          .map(y => rows[y].join(' '))
          .join('\n');
        resolve(text);
      } else if (item.text) {
        (rows[item.y] = rows[item.y] || []).push(item.text);
      }
    });
  });
}

async function extractText(file) {
  const { mimetype, buffer } = file;

  if (mimetype === 'application/pdf') {
    const text = await extractPdfText(buffer);
    return text;
  }

  if (mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  }

  throw new Error('Unsupported file type. Please upload a PDF or DOCX.');
}

module.exports = { extractText };