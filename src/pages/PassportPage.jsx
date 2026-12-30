import React, { useEffect, useState } from 'react';
import { Download, Eye, EyeOff, ShieldCheck, Upload } from 'lucide-react';
import { PASSPORT_SPECS } from '../data/specs.js';
import { makePassportPhoto } from '../utils/docEngine.js';

export default function PassportPage({ spec = PASSPORT_SPECS[0] }) {
  const [file, setFile] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [offsetY, setOffsetY] = useState(0);
  const [showGuide, setShowGuide] = useState(true);
  const [single, setSingle] = useState(null);
  const [sheet, setSheet] = useState(null);

  useEffect(() => {
    document.title = `Free ${spec.country} Photo Maker (${spec.shortName}) — PrivateDoc`;
  }, [spec]);

  const generate = async (targetFile = file, z = zoom, oy = offsetY) => {
    if (!targetFile) return;
    const s = await makePassportPhoto(targetFile, spec, { zoom: z, offsetY: oy, makePrintSheet: false });
    const sh = await makePassportPhoto(targetFile, spec, { zoom: z, offsetY: oy, makePrintSheet: true });
    setSingle(s);
    setSheet(sh);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div>
        <h1 className="text-2xl font-extrabold">{spec.country} Photo Maker</h1>
        <p className="mt-1 text-sm text-slate-600">{spec.notes}</p>
      </div>

      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/40 p-7 text-center transition hover:border-blue-500 hover:bg-blue-50">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
          <Upload size={24} />
        </span>
        <span className="mt-3 text-sm font-bold text-slate-900">{file ? file.name : 'Tap to pick your portrait photo'}</span>
        <span className="mt-0.5 text-xs text-slate-500">Stand facing a light plain wall · Never uploaded</span>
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
        <div className="flex flex-wrap items-end gap-4 rounded-2xl bg-slate-50 p-4">
          <label className="min-w-[140px] flex-1 text-xs font-semibold text-slate-700">
            Zoom ({zoom.toFixed(2)}×)
            <input type="range" min="1" max="2.2" step="0.05" value={zoom} onChange={(e) => { const v = Number(e.target.value); setZoom(v); generate(file, v, offsetY); }} className="mt-1 w-full accent-blue-700" />
          </label>
          <label className="min-w-[140px] flex-1 text-xs font-semibold text-slate-700">
            Move Up / Down
            <input type="range" min="-1" max="1" step="0.05" value={offsetY} onChange={(e) => { const v = Number(e.target.value); setOffsetY(v); generate(file, zoom, v); }} className="mt-1 w-full accent-blue-700" />
          </label>
          <button
            type="button"
            onClick={() => setShowGuide((g) => !g)}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            {showGuide ? <EyeOff size={14} /> : <Eye size={14} />} {showGuide ? 'Hide' : 'Show'} face guide
          </button>
        </div>
      )}

      {single && sheet && (
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-3 rounded-2xl border border-slate-200 p-4 text-center">
            <div className="text-xs font-bold text-slate-700">Digital Upload ({spec.shortName})</div>
            <div className="relative mx-auto inline-block overflow-hidden rounded-lg border border-slate-200">
              <img src={single.url} alt="Single ID" className="max-h-56" />
              {showGuide && (
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  {/* Face oval + eye level guide (preview only — NOT baked into download!) */}
                  <div className="h-[62%] w-[52%] rounded-full border-2 border-dashed border-emerald-400 shadow-[0_0_0_999px_rgba(15,23,42,0.12)]" />
                  <div className="absolute left-0 right-0 top-[42%] border-t border-dashed border-white/80" />
                </div>
              )}
            </div>
            <a href={single.url} download={single.filename} className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-blue-700 text-xs font-bold text-white hover:bg-blue-800">
              <Download size={14} /> Download Single ({(single.sizeBytes / 1024).toFixed(0)} KB)
            </a>
            <p className="text-[10px] text-slate-400">Green guide is preview-only (not printed on your photo).</p>
          </div>

          <div className="space-y-3 rounded-2xl border border-slate-200 p-4 text-center">
            <div className="text-xs font-bold text-slate-700">4×6&quot; Printable Sheet ({sheet.count} photos)</div>
            <img src={sheet.url} alt="4x6 Sheet" className="mx-auto max-h-56 rounded-lg border border-slate-200" />
            <a href={sheet.url} download={sheet.filename} className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-700 text-xs font-bold text-white hover:bg-emerald-800">
              <Download size={14} /> Download 4×6&quot; Sheet
            </a>
            <p className="text-[10px] text-slate-400">Print at any pharmacy/photo kiosk for pennies.</p>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2 text-xs font-medium text-emerald-800">
        <ShieldCheck size={15} /> Your face photo never leaves your device.
      </div>
    </div>
  );
}
