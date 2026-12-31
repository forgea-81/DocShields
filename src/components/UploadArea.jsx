export default function UploadArea({ onFile }) {
  return (
    <label
      className="flex cursor-pointer flex-col gap-1 rounded-xl border-2 border-dashed border-slate-300 bg-white px-4 py-8 text-center hover:border-blue-500"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        onFile(e.dataTransfer.files[0]);
      }}
    >
      <input
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => onFile(e.target.files[0])}
      />
      <strong>Pilih atau seret foto dokumen</strong>
      <span className="text-sm text-slate-500">
        Foto diproses di perangkatmu, tidak diunggah.
      </span>
    </label>
  );
}