import { createWorker } from 'tesseract.js';

// huruf yang sering tertukar dengan angka
const fix = { O: '0', o: '0', D: '0', I: '1', l: '1', '|': '1', Z: '2', S: '5', B: '8' };

export async function findNumbers(image) {
  const scale = Math.min(1, 2000 / Math.max(image.width, image.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);

  const worker = await createWorker('eng');
  try {
    const { data } = await worker.recognize(canvas, {}, { blocks: true });
    const lines = (data.blocks ?? []).flatMap((b) => b.paragraphs.flatMap((p) => p.lines));
    const boxes = [];

    for (const line of lines) {
      let run = [];
      let count = 0;

      const flush = () => {
        if (count >= 14 && count <= 18) {
          const x0 = Math.min(...run.map((w) => w.bbox.x0)) - 6;
          const y0 = Math.min(...run.map((w) => w.bbox.y0)) - 6;
          const x1 = Math.max(...run.map((w) => w.bbox.x1)) + 6;
          const y1 = Math.max(...run.map((w) => w.bbox.y1)) + 6;
          boxes.push({
            x: x0 / canvas.width,
            y: y0 / canvas.height,
            w: (x1 - x0) / canvas.width,
            h: (y1 - y0) / canvas.height,
          });
        }
        run = [];
        count = 0;
      };

      for (const word of line.words) {
        const clean = word.text.replace(/[\s:.\-]/g, '');
        if (!clean) continue;
        const digits = clean.replace(/[OoDIl|ZSB]/g, (c) => fix[c]);
        if (/^\d+$/.test(digits)) {
          run.push(word);
          count += digits.length;
        } else {
          flush();
        }
      }
      flush();
    }

    return boxes;
  } finally {
    await worker.terminate();
  }
}