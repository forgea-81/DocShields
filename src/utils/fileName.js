const KEY = 'docshields-counter';

// yang disimpan cuma tanggal dan nomor urut, bukan data dokumen
export function nextFileName() {
  const now = new Date();
  const two = (n) => String(n).padStart(2, '0');
  const date = `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;

  let n = 1;
  try {
    const last = JSON.parse(localStorage.getItem(KEY));
    if (last?.date === date) n = last.n + 1;
    localStorage.setItem(KEY, JSON.stringify({ date, n }));
  } catch {
    // penyimpanan diblokir: tetap pakai nomor 1
  }

  return `docshields_${date}_${n}.jpg`;
}