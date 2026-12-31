import { useRef, useState } from 'react';
import UploadArea from './components/UploadArea';
import StampForm from './components/StampForm';
import PreviewCanvas from './components/PreviewCanvas';

export default function App() {
  const canvasRef = useRef(null);
  const [image, setImage] = useState(null);
  const [form, setForm] = useState({
    untukApa: '',
    tujuan: '',
    pakaiTanggal: false,
    size: 0.035,
    opacity: 0.35,
    gap: 4,
  });

  const untukApa = form.untukApa.trim();
  const tujuan = form.tujuan.trim();
  const ready = Boolean(untukApa && tujuan);

  const tanggal = form.pakaiTanggal
    ? new Date()
        .toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' })
        .replaceAll('/', '-')
    : '';
  const text = [untukApa, tujuan, tanggal && ready ? tanggal : '']
    .filter(Boolean)
    .join(' * ')
    .toUpperCase();

  function loadFile(file) {
    if (!file) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setImage(img);
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      alert('File tidak bisa dibaca. Pakai JPG, PNG, atau WebP.');
    };
    img.src = url;
  }

  function download() {
    canvasRef.current.toBlob(
      (blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'docshields.jpg';
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      },
      'image/jpeg',
      0.92
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <main className="mx-auto grid max-w-xl gap-4 p-4">
        <header className="text-center">
          <h1 className="text-3xl font-bold text-blue-700">DocShields</h1>
          <p className="text-slate-500">
            Beri stempel tujuan pada KTP, SIM, atau KK sebelum dikirim.
          </p>
        </header>

        <UploadArea onFile={loadFile} />
        <StampForm form={form} onChange={setForm} />

        {image && (
          <>
            <PreviewCanvas canvasRef={canvasRef} image={image} text={text} options={form} />
            <button
              onClick={download}
              disabled={!ready}
              className="cursor-pointer rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Download
            </button>
          </>
        )}
      </main>
    </div>
  );
}