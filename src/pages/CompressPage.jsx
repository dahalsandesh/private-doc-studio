import React, { useEffect, useState } from 'react';
import { Download, ShieldCheck, Upload } from 'lucide-react';
import { compressImageToKb } from '../utils/docEngine.js';

export default function CompressPage({ initialKb = 200, heading = 'Compress Image to Exact KB Limit', desc = 'Shrink any JPG, PNG, or WebP photo strictly under your required portal file size — 100% locally.' }) {
  const [targetKb, setTargetKb] = useState(initialKb);
  const [sourceFile, setSourceFile] = useState(null);
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);

  const runCompress = async (file, kb) => {
    if (!file) return;
    try {
      setBusy(true);
      const out = await compressImageToKb(file, kb);
      setResult(out);
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    setTargetKb(initialKb);
    document.title = `${heading} — PrivateDoc Studio`;
  }, [initialKb, heading]);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSourceFile(file);
    await runCompress(file, targetKb);
  };

  const selectPreset = async (kb) => {
    setTargetKb(kb);
    if (sourceFile) await runCompress(sourceFile, kb);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div>
        <h1 className="text-2xl font-extrabold">{heading}</h1>
        <p className="mt-1 text-sm text-slate-600">{desc}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {[50, 100, 200, 240, 500, 1024].map((kb) => (
          <button
            key={kb}
            type="button"
            onClick={() => selectPreset(kb)}
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              targetKb === kb ? 'bg-indigo-700 text-white' : 'border border-slate-200 bg-slate-50 text-slate-700'
            }`}
          >
            ≤ {kb === 1024 ? '1 MB' : `${kb} KB`}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-end gap-2">
        <label className="min-w-0 flex-1 text-xs font-semibold text-slate-700">
          Custom max size (KB)
          <input type="number" min={15} max={5000} value={targetKb} onChange={(e) => setTargetKb(Number(e.target.value) || 200)} className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 text-base sm:text-sm" />
        </label>
        {sourceFile && (
          <button
            type="button"
            disabled={busy}
            onClick={() => runCompress(sourceFile, targetKb)}
            className="h-10 rounded-lg bg-slate-900 px-4 text-xs font-bold text-white hover:bg-slate-800 disabled:opacity-60"
          >
            {busy ? 'Compressing…' : `Re-compress ≤ ${targetKb} KB`}
          </button>
        )}
      </div>

      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-8 text-center hover:border-indigo-500">
        <Upload className="text-indigo-700" size={28} />
        <span className="mt-2 text-sm font-semibold">{busy ? 'Compressing locally…' : 'Select JPG, PNG, or WebP photo'}</span>
        <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handleFile} />
      </label>

      {result && (
        <div className="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-900">
            <span>Original: <strong>{(result.origBytes / 1024).toFixed(1)} KB</strong></span>
            <span>Compressed: <strong>{(result.sizeBytes / 1024).toFixed(1)} KB</strong></span>
          </div>
          <img src={result.url} alt="Compressed preview" className="mx-auto max-h-56 rounded-lg border border-white shadow-sm" />
          <a href={result.url} download={result.filename} className="flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 text-sm font-bold text-white hover:bg-emerald-800">
            <Download size={16} /> Download {result.filename}
          </a>
        </div>
      )}

      <div className="flex items-center gap-2 text-xs text-emerald-800">
        <ShieldCheck size={15} /> Photos stay strictly on your device — safe for IDs &amp; passports.
      </div>
    </div>
  );
}
