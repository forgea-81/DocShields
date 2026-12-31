const fields = [
  { key: 'untukApa', label: 'Untuk apa', placeholder: 'Verifikasi akun' },
  { key: 'tujuan', label: 'Tujuannya', placeholder: 'Bank XYZ' },
];

const sliders = [
  { key: 'size', label: 'Ukuran', min: 0.02, max: 0.07, step: 0.005 },
  { key: 'opacity', label: 'Transparansi', min: 0.15, max: 0.8, step: 0.05 },
  { key: 'gap', label: 'Jarak baris', min: 2, max: 8, step: 0.5 },
];

export default function StampForm({ form, onChange }) {
  const set = (key, value) => onChange({ ...form, [key]: value });

  return (
    <div className="grid gap-3 rounded-xl bg-white p-4 shadow-sm">
      {fields.map(({ key, label, placeholder }) => (
        <label key={key} className="grid gap-1 text-sm font-semibold">
          {label}
          <input
            className="rounded-lg border border-slate-300 p-2.5 text-base font-normal focus:border-blue-500 focus:outline-none"
            value={form[key]}
            placeholder={placeholder}
            onChange={(e) => set(key, e.target.value)}
          />
        </label>
      ))}

      <label className="flex items-center gap-2 text-sm font-semibold">
        <input
          type="checkbox"
          className="size-4 accent-blue-600"
          checked={form.pakaiTanggal}
          onChange={(e) => set('pakaiTanggal', e.target.checked)}
        />
        Tambahkan tanggal hari ini
      </label>

      {sliders.map(({ key, label, ...range }) => (
        <label key={key} className="grid gap-1 text-sm font-semibold">
          {label}
          <input
            type="range"
            className="accent-blue-600"
            {...range}
            value={form[key]}
            onChange={(e) => set(key, Number(e.target.value))}
          />
        </label>
      ))}
    </div>
  );
}