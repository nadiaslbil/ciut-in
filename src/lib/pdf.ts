export async function compressPdf(file: File) {
  try {
    // Dynamic imports to avoid SSR issues
    const pdfjs = await import('pdfjs-dist');
    const { jsPDF } = await import('jspdf');

    // Set worker path to local file in public folder for reliability
    pdfjs.GlobalWorkerOptions.workerSrc = '/workers/pdf.worker.min.mjs';

    const arrayBuffer = await file.arrayBuffer();
    const loadingTask = pdfjs.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;
    
    const doc = new jsPDF({
      orientation: 'p',
      unit: 'px',
      compress: true
    });

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const viewport = page.getViewport({ scale: 1.5 });
      
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      if (!context) continue;

      canvas.height = viewport.height;
      canvas.width = viewport.width;

      await page.render({
        canvasContext: context,
        viewport: viewport,
        canvas: canvas as any
      }).promise;

      const imgData = canvas.toDataURL('image/jpeg', 0.6);
      
      if (i > 1) {
        doc.addPage([viewport.width, viewport.height], viewport.width > viewport.height ? 'l' : 'p');
      } else {
        doc.deletePage(1);
        doc.addPage([viewport.width, viewport.height], viewport.width > viewport.height ? 'l' : 'p');
      }

      doc.addImage(imgData, 'JPEG', 0, 0, viewport.width, viewport.height, undefined, 'FAST');
    }

    const compressedPdfBlob = doc.output('blob');
    return compressedPdfBlob;
  } catch (error) {
    console.error("Aggressive PDF compression error:", error);
    throw error;
  }
}
