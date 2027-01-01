import { useEffect, useRef, useState } from 'react';
import { drawStamp } from '../utils/drawStamp';

const clamp = (n) => Math.min(1, Math.max(0, n));

const toBox = (a, b) => ({
  x: Math.min(a.x, b.x),
  y: Math.min(a.y, b.y),
  w: Math.abs(a.x - b.x),
  h: Math.abs(a.y - b.y),
});

export default function PreviewCanvas({ canvasRef, image, text, options, boxes, coverMode, outline, onAddBox }) {
  const { size, opacity, gap } = options;
  const start = useRef(null);
  const [draft, setDraft] = useState(null);

  useEffect(() => {
  const canvas = canvasRef.current;
  const allBoxes = draft && !outline ? [...boxes, draft] : boxes;
  drawStamp(canvas, image, text, { size, opacity, gap, boxes: allBoxes });

  if (draft && outline) {
    const ctx = canvas.getContext('2d');
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = Math.max(3, canvas.width / 300);
    ctx.strokeRect(
      draft.x * canvas.width,
      draft.y * canvas.height,
      draft.w * canvas.width,
      draft.h * canvas.height
    );
  }
}, [canvasRef, image, text, size, opacity, gap, boxes, draft, outline]);

  function point(e) {
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: clamp((e.clientX - rect.left) / rect.width),
      y: clamp((e.clientY - rect.top) / rect.height),
    };
  }

  function handleDown(e) {
    if (!coverMode) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = point(e);
  }

  function handleMove(e) {
    if (start.current) setDraft(toBox(start.current, point(e)));
  }

  function handleUp(e) {
    if (!start.current) return;
    const box = toBox(start.current, point(e));
    if (box.w > 0.01 && box.h > 0.01) onAddBox(box);
    cancel();
  }

  function cancel() {
    start.current = null;
    setDraft(null);
  }

  return (
    <canvas
      ref={canvasRef}
      onPointerDown={handleDown}
      onPointerMove={handleMove}
      onPointerUp={handleUp}
      onPointerCancel={cancel}
      className={`h-auto w-full rounded-lg shadow ${coverMode ? 'cursor-crosshair touch-none' : ''}`}
    />
  );
}