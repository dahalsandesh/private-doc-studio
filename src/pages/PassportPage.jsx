import React, { useEffect, useState } from 'react';
import { Download, ShieldCheck, Upload } from 'lucide-react';
import { PASSPORT_SPECS } from '../data/specs.js';
import { makePassportPhoto } from '../utils/docEngine.js';

export default function PassportPage({ spec = PASSPORT_SPECS[0] }) {
  const [file, setFile] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [offsetY, setOffsetY] = useState(0);
  const [single, setSingle] = useState(null);
  const [sheet, setSheet] = useState(null);

  useEffect(() => {
    document.title = `Free ${spec.country} Photo Maker (${spec.shortName}) — PrivateDoc Studio`;
  }, [spec]);

  const generate = async (targetFile = file, z = zoom, oy = offsetY) => {
    if (!targetFile) return;
    const s = await makePassportPhoto(targetFile, spec, { zoom: z, offsetY: oy, makePrintSheet: false });
    const sh = await makePassportPhoto(targetFile, spec, { zoom: z, offsetY: oy, makePrintSheet: true });
    setSingle(s);
    setSheet(sh);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div>
        <h1 className="text-2xl font-extrabold">{spec.country} Photo Maker</h1>
        <p className="mt-1 text-sm text-slate-600">{spec.notes}</p>
      </div>

      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-7 text-center hover:border-indigo-500">
        <Upload className="text-indigo-700" size={26} />
        <span className="mt-2 text-sm font-semibold">{file ? file.name : 'Choose portrait photo (light plain wall works best)'}</span>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            setFile(f);
            generate(f, zoom, offsetY);
          }}
        />
      </label>

      {file && (
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-xs font-semibold">
            Zoom: {zoom.toFixed(2)}×
            <input type="range" min="1" max="2.2" step="0.05" value={zoom} onChange={(e) => { const v = Number(e.target.value); setZoom(v); generate(file, v, offsetY); }} className="mt-1 w-full" />
          </label>
          <label className="block text-xs font-semibold">
            Vertical Position
            <input type="range" min="-1" max="1" step="0.05" value={offsetY} onChange={(e) => { const v = Number(e.target.value); setOffsetY(v); generate(file, zoom, v); }} className="mt-1 w-full" />
          </label>
        </div>
      )}

      {single && sheet && (
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2 rounded-xl border border-slate-200 p-4 text-center">
            <div className="text-xs font-bold text-slate-700">Digital Upload ({spec.shortName})</div>
            <img src={single.url} alt="Single ID" className="mx-auto max-h-48 rounded border border-slate-200" />
            <a href={single.url} download={single.filename} className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-indigo-700 text-xs font-bold text-white hover:bg-indigo-800">
              <Download size={14} /> Single ({(single.sizeBytes / 1024).toFixed(0)} KB)
            </a>
          </div>
          <div className="space-y-2 rounded-xl border border-slate-200 p-4 text-center">
            <div className="text-xs font-bold text-slate-700">4×6&quot; Printable Sheet ({sheet.count} photos)</div>
            <img src={sheet.url} alt="4x6 Sheet" className="mx-auto max-h-48 rounded border border-slate-200" />
            <a href={sheet.url} download={sheet.filename} className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-700 text-xs font-bold text-white hover:bg-emerald-800">
              <Download size={14} /> Download 4×6&quot; Sheet
            </a>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2 text-xs text-emerald-800">
        <ShieldCheck size={15} /> 100% private — your face/ID photo never leaves your phone or computer.
      </div>
    </div>
  );
}
