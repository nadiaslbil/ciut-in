import { PDFDocument } from 'pdf-lib';

export async function compressPdf(file: File) {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const pdfDoc = await PDFDocument.load(arrayBuffer);
    
    // Create a new document to strip away unused objects and metadata
    const compressedDoc = await PDFDocument.create();
    
    // Copy all pages from the original document
    const pages = await compressedDoc.copyPages(pdfDoc, pdfDoc.getPageIndices());
    pages.forEach((page) => compressedDoc.addPage(page));

    // Flatten forms if any (reduces size by converting interactive fields to static content)
    const form = compressedDoc.getForm();
    try {
      form.flatten();
    } catch (e) {
      // Ignore if flattening fails or no forms exist
    }

    // Save with maximum structural optimization
    const compressedPdfBytes = await compressedDoc.save({
      useObjectStreams: true,
      addDefaultPage: false,
      objectsPerStream: 50, // Denser object streams
    });

    return new Blob([compressedPdfBytes as any], { type: 'application/pdf' });
  } catch (error) {
    console.error("PDF compression error:", error);
    throw error;
  }
}
