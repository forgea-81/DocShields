import { useEffect } from 'react';
import { drawStamp } from '../utils/drawStamp';

export default function PreviewCanvas({ canvasRef, image, text, options }) {
  const { size, opacity, gap } = options;

  useEffect(() => {
    drawStamp(canvasRef.current, image, text, { size, opacity, gap });
  }, [canvasRef, image, text, size, opacity, gap]);

  return <canvas ref={canvasRef} className="h-auto w-full rounded-lg shadow" />;
}