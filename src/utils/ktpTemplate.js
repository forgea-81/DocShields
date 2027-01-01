// [x1, y1, x2, y2] relatif terhadap kartu (0 sampai 1). Angka ini bisa disetel.
export const KTP_FIELDS = [
  { key: 'nik', label: 'NIK', area: [0.2, 0.17, 0.73, 0.26] },
  { key: 'nama', label: 'Nama', area: [0.27, 0.265, 0.73, 0.325] },
  { key: 'lahir', label: 'Tempat/Tgl lahir', area: [0.27, 0.325, 0.73, 0.385] },
  { key: 'kelamin', label: 'Jenis kelamin & gol. darah', area: [0.27, 0.385, 0.73, 0.44] },
  { key: 'alamat', label: 'Alamat lengkap', area: [0.27, 0.44, 0.73, 0.66] },
  { key: 'agama', label: 'Agama', area: [0.27, 0.66, 0.73, 0.715] },
  { key: 'status', label: 'Status perkawinan', area: [0.27, 0.715, 0.73, 0.77] },
  { key: 'kerja', label: 'Pekerjaan', area: [0.27, 0.77, 0.73, 0.825] },
  { key: 'foto', label: 'Foto wajah', area: [0.73, 0.21, 0.98, 0.75] },
  { key: 'ttd', label: 'Tanda tangan', area: [0.75, 0.84, 0.97, 0.97] },
];

export function getKtpBoxes(card, selected) {
  return KTP_FIELDS.filter((f) => selected.includes(f.key)).map(({ area: [x1, y1, x2, y2] }) => ({
    x: card.x + x1 * card.w,
    y: card.y + y1 * card.h,
    w: (x2 - x1) * card.w,
    h: (y2 - y1) * card.h,
  }));
}