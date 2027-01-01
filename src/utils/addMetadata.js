import piexif from 'piexifjs';

// EXIF dasar hanya aman untuk karakter ASCII
const toAscii = (value) => value.normalize('NFKD').replace(/[^\x20-\x7E]/g, '');

export function addMetadata(dataUrl, { dari, untukApa, tujuan }) {
  const description = [
    dari && `Dari: ${dari}`,
    `Untuk: ${untukApa}`,
    `Tujuan: ${tujuan}`,
    `Dibuat: ${new Date().toISOString().slice(0, 10)}`,
  ]
    .filter(Boolean)
    .join(' | ');

  const zeroth = {
    [piexif.ImageIFD.ImageDescription]: toAscii(description),
    [piexif.ImageIFD.Software]: 'DocShields',
  };
  if (dari) zeroth[piexif.ImageIFD.Artist] = toAscii(dari);

  return piexif.insert(piexif.dump({ '0th': zeroth }), dataUrl);
}