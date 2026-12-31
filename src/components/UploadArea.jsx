export default function UploadArea({ onFile }) {
  return (
    <label
      className="grid cursor-pointer gap-2 rounded-lg border border-dashed px-6 py-20 text-center hover:bg-muted focus-within:ring-2 focus-within:ring-ring"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        onFile(e.dataTransfer.files[0]);
      }}
    >
      <input
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(e) => onFile(e.target.files[0])}
      />
      <span className="text-lg font-medium">Pilih foto KTP, SIM, atau KK</span>
      <span className="text-sm text-muted-foreground">
        Foto diproses di perangkatmu dan tidak diunggah.
      </span>
    </label>
  );
}