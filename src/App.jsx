import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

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

export default App
