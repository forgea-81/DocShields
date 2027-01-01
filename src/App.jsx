import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import UploadArea from './components/UploadArea';
import StampForm from './components/StampForm';
import PreviewCanvas from './components/PreviewCanvas';
import AutoCoverButton from './components/AutoCoverButton';
import { addMetadata } from './utils/addMetadata';
import KtpFields from './components/KtpFields';
import { getKtpBoxes } from './utils/ktpTemplate';
import { nextFileName } from './utils/fileName';

export default function App() {
  const canvasRef = useRef(null);
  const [image, setImage] = useState(null);
  const [boxes, setBoxes] = useState([]);
  const [card, setCard] = useState(null);
const [marking, setMarking] = useState(false);
const [selected, setSelected] = useState([]);
const fieldBoxes = card ? getKtpBoxes(card, selected) : [];
  const [coverMode, setCoverMode] = useState(false);
  const [form, setForm] = useState({
    dari: '',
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
      setBoxes([]);
      setCard(null);
setMarking(false);
setSelected([]);
      setCoverMode(false);
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      alert('File tidak bisa dibaca. Pakai JPG, PNG, atau WebP.');
    };
    img.src = url;
  }

  async function download() {
  const dataUrl = addMetadata(canvasRef.current.toDataURL('image/jpeg', 0.92), {
    dari: form.dari.trim(),
    untukApa,
    tujuan,
  });
  const blob = await (await fetch(dataUrl)).blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = nextFileName();
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
          <h1 className="font-semibold">DocShields</h1>
          {image && (
            <Button variant="ghost" onClick={() => setImage(null)}>
              Ganti foto
            </Button>
          )}
        </div>
      </header>

      {!image ? (
        <main className="mx-auto max-w-xl px-4 py-16">
          <UploadArea onFile={loadFile} />
        </main>
      ) : (
        <main className="mx-auto grid max-w-5xl gap-8 px-4 py-6 lg:grid-cols-[1fr_320px] lg:items-start">
          <div className="min-w-0">
            <PreviewCanvas
              canvasRef={canvasRef}
              image={image}
              text={text}
              options={form}
              boxes={[...fieldBoxes, ...boxes]}
              coverMode={coverMode || marking}
outline={marking}
onAddBox={(box) => {
  if (marking) {
    setCard(box);
    setMarking(false);
  } else {
    setBoxes((prev) => [...prev, box]);
  }
}}
            />
          </div>

          <aside className="grid gap-6">
            <StampForm form={form} onChange={setForm} />

            <section className="grid gap-2 border-t pt-6">
              <h2 className="text-sm font-medium">Tutup data</h2>
              <KtpFields
  hasCard={Boolean(card)}
  marking={marking}
  onMark={() => {
    setMarking(!marking);
    setCoverMode(false);
  }}
  selected={selected}
  onSelect={setSelected}
/>
              <div className="flex flex-wrap gap-2">
                <AutoCoverButton
                  key={image.src}
                  image={image}
                  onFound={(found) => setBoxes((prev) => [...prev, ...found])}
                />
                <Button
                  variant={coverMode ? 'default' : 'outline'}
                  onClick={() => setCoverMode(!coverMode)}
                >
                  {coverMode ? 'Selesai' : 'Tutup manual'}
                </Button>
                <Button
                  variant="outline"
                  disabled={!boxes.length}
                  onClick={() => setBoxes(boxes.slice(0, -1))}
                >
                  Urungkan
                </Button>
                <Button variant="ghost" disabled={!boxes.length} onClick={() => setBoxes([])}>
                  Hapus
                </Button>
              </div>
              {coverMode && (
                <p className="text-sm text-muted-foreground">Seret di atas foto.</p>
              )}
            </section>

            <div className="grid gap-2 border-t pt-6">
              <Button size="lg" onClick={download} disabled={!ready}>
                Download JPG
              </Button>
              {!ready && (
                <p className="text-sm text-muted-foreground">
                  Isi "Untuk apa" dan "Tujuannya" dulu.
                </p>
              )}
            </div>
          </aside>
        </main>
      )}
    </div>
  );
}