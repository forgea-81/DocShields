import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { findNumbers } from '../utils/findNumbers';

export default function AutoCoverButton({ image, onFound }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  async function scan() {
    setBusy(true);
    setMessage('');
    try {
      const boxes = await findNumbers(image);
      if (!alive.current) return;
      onFound(boxes);
      setMessage(
        boxes.length
          ? `${boxes.length} nomor ditutup. Periksa lagi sebelum diunduh.`
          : 'Nomor tidak terdeteksi. Tutup manual, ya.'
      );
    } catch {
      if (alive.current) setMessage('Gagal memindai. Cek koneksi internet.');
    } finally {
      if (alive.current) setBusy(false);
    }
  }

  return (
    <>
      <Button className="w-full" onClick={scan} disabled={busy} variant="secondary">
        {busy ? 'Memindai...' : 'Tutup NIK otomatis'}
      </Button>
      {message && <p className="w-full text-sm text-muted-foreground">{message}</p>}
    </>
  );
}