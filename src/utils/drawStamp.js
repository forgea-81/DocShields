const MAX_SIDE = 3000;

export function drawStamp(canvas, image, text, { size, opacity, gap, boxes = [] }) {
  const scale = Math.min(1, MAX_SIDE / Math.max(image.width, image.height));
  const width = Math.round(image.width * scale);
  const height = Math.round(image.height * scale);

  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(image, 0, 0, width, height);

  // kotak penutup, posisinya disimpan dalam skala 0 sampai 1
  ctx.fillStyle = '#000';
  for (const box of boxes) {
    ctx.fillRect(box.x * width, box.y * height, box.w * width, box.h * height);
  }

  if (!text) return;

  const fontSize = Math.max(12, width * size);
  ctx.font = `bold ${fontSize}px sans-serif`;
  ctx.fillStyle = `rgba(200, 0, 0, ${opacity})`;

  const stepX = ctx.measureText(text).width + fontSize * 2;
  const stepY = fontSize * gap;
  const diagonal = Math.hypot(width, height);

  ctx.save();
  ctx.translate(width / 2, height / 2);
  ctx.rotate(-Math.PI / 6);
  for (let y = -diagonal / 2; y <= diagonal / 2; y += stepY) {
    for (let x = -diagonal / 2 - stepX; x <= diagonal / 2; x += stepX) {
      ctx.fillText(text, x, y);
    }
  }
  ctx.restore();
}