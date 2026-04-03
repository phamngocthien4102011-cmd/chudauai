const fs = require('fs');
const AdmZip = require('adm-zip');

try {
  const zip = new AdmZip('thu vien so.docx');
  const xml = zip.readAsText('word/document.xml');
  
  // Extract text between XML tags
  const text = xml
    .replace(/<w:br[^>]*\/>/g, '\n')
    .replace(/<\/w:p>/g, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  
  console.log(text);
} catch(e) {
  // Try alternative approach - just parse XML manually
  const zip = new AdmZip('thu vien so.docx');
  const entries = zip.getEntries();
  const docEntry = entries.find(e => e.entryName === 'word/document.xml');
  if (docEntry) {
    const xml = docEntry.getData().toString('utf8');
    const text = xml
      .replace(/<w:br[^>]*\/>/g, '\n')
      .replace(/<\/w:p>/g, '\n')
      .replace(/<[^>]+>/g, '')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
    console.log(text);
  }
}
