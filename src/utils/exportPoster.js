import { toPng, toJpeg } from 'html-to-image';
import { jsPDF } from 'jspdf';

/**
 * Download the poster DOM element as a high-resolution PNG or JPEG image.
 */
export const downloadPosterImage = async (elementRef, filename = 'ecogen-poster', format = 'png') => {
  if (!elementRef || !elementRef.current) {
    throw new Error('Poster canvas element not found.');
  }

  try {
    const node = elementRef.current;
    
    const options = {
      quality: 0.98,
      pixelRatio: 2.5, // Crisp 2.5x high-DPI export
      cacheBust: true,
      style: {
        transform: 'none',
        borderRadius: '0px',
      }
    };

    let dataUrl;
    if (format === 'jpeg' || format === 'jpg') {
      dataUrl = await toJpeg(node, options);
    } else {
      dataUrl = await toPng(node, options);
    }

    const link = document.createElement('a');
    link.download = `${filename.replace(/[^a-zA-Z0-9_-]/g, '-').toLowerCase()}-${Date.now()}.${format}`;
    link.href = dataUrl;
    link.click();
    return true;
  } catch (err) {
    console.error('Error exporting poster image:', err);
    throw err;
  }
};

/**
 * Download the poster DOM element as a high-quality PDF document.
 */
export const downloadPosterPDF = async (elementRef, filename = 'ecogen-poster', orientation = 'p') => {
  if (!elementRef || !elementRef.current) {
    throw new Error('Poster canvas element not found.');
  }

  try {
    const node = elementRef.current;

    // Capture high-resolution image first
    const dataUrl = await toPng(node, {
      quality: 1,
      pixelRatio: 3, // Ultra-sharp print quality
      cacheBust: true,
      style: {
        transform: 'none',
        borderRadius: '0px',
      }
    });

    const img = new Image();
    img.src = dataUrl;
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
    });

    const isLandscape = img.width > img.height;
    const docOrientation = isLandscape ? 'landscape' : 'portrait';

    // A4 dimensions in mm: 210 x 297 (or landscape 297 x 210)
    const pdf = new jsPDF({
      orientation: docOrientation,
      unit: 'mm',
      format: 'a4'
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    // Scale to fit neatly on the page with padding
    const margin = 10;
    const maxWidth = pageWidth - (margin * 2);
    const maxHeight = pageHeight - (margin * 2);

    const imgRatio = img.width / img.height;
    let renderWidth = maxWidth;
    let renderHeight = maxWidth / imgRatio;

    if (renderHeight > maxHeight) {
      renderHeight = maxHeight;
      renderWidth = maxHeight * imgRatio;
    }

    const posX = (pageWidth - renderWidth) / 2;
    const posY = (pageHeight - renderHeight) / 2;

    pdf.addImage(dataUrl, 'PNG', posX, posY, renderWidth, renderHeight);
    pdf.save(`${filename.replace(/[^a-zA-Z0-9_-]/g, '-').toLowerCase()}-${Date.now()}.pdf`);

    return true;
  } catch (err) {
    console.error('Error exporting poster PDF:', err);
    throw err;
  }
};
