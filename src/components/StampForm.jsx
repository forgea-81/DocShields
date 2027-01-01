import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';

const fields = [
  { key: 'dari', label: 'Dari siapa (opsional, hanya di metadata)', placeholder: 'Nama kamu' },
  { key: 'untukApa', label: 'Untuk apa', placeholder: 'Verifikasi akun' },
  { key: 'tujuan', label: 'Tujuannya', placeholder: 'Bank XYZ' },
];

const sliders = [
  { key: 'size', label: 'Ukuran', min: 0.02, max: 0.07, step: 0.005 },
  { key: 'opacity', label: 'Ketebalan warna', min: 0.15, max: 0.8, step: 0.05 },
  { key: 'gap', label: 'Jarak baris', min: 2, max: 8, step: 0.5 },
];

export default function StampForm({ form, onChange }) {
  const set = (key, value) => onChange({ ...form, [key]: value });

  return (
    <section className="grid gap-4">
      {fields.map(({ key, label, placeholder }) => (
        <div key={key} className="grid gap-2">
          <Label htmlFor={key}>{label}</Label>
          <Input
            id={key}
            value={form[key]}
            placeholder={placeholder}
            onChange={(e) => set(key, e.target.value)}
          />
        </div>
      ))}

      <div className="flex items-center gap-2">
        <Checkbox
          id="pakaiTanggal"
          checked={form.pakaiTanggal}
          onCheckedChange={(checked) => set('pakaiTanggal', checked === true)}
        />
        <Label htmlFor="pakaiTanggal">Tambahkan tanggal hari ini</Label>
      </div>

      {sliders.map(({ key, label, ...range }) => (
        <div key={key} className="grid gap-3">
          <Label>{label}</Label>
          <Slider
            {...range}
            aria-label={label}
            value={[form[key]]}
            onValueChange={(v) => set(key, Array.isArray(v) ? v[0] : v)}
          />
        </div>
      ))}
    </section>
  );
}