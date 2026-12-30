import React, { useEffect, useState } from 'react';
import { ShieldCheck, Upload } from 'lucide-react';
import { imagesToPdf, mergePdfs, rotatePdf, splitPdf } from '../utils/docEngine.js';

export default function PdfToolPage({ mode = 'merge' }) {
  const [files, setFiles] = useState([]);
  const [range, setRange] = useState('1-2');
  const [angle, setAngle] = useState(90);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const meta = {
    merge: ['Merge PDF Files Locally', 'Combine multiple PDF documents in order without uploading them anywhere.'],
    split: ['Split / Extract PDF Pages', 'Enter exact page numbers or ranges (for example: 1-3, 5) to save as a new PDF.'],
    rotate: ['Rotate PDF Pages Permanently', 'Rotate every page of a scanned PDF by 90°, 180°, or 270°.'],
    images: ['Convert Images to PDF', 'Combine JPG or PNG photos into one clean PDF document right in your browser.'],
  }[mode];

  useEffect(() => {
    document.title = `${meta[0]} — PrivateDoc Studio`;
    setFiles([]);
    setMsg('');
  }, [mode]);

  const run = async () => {
    if (!files.length) return;
    try {
      setBusy(true);
      setMsg('');
      let res;
      if (mode === 'merge') res = await mergePdfs(files);
      else if (mode === 'split') res = await splitPdf(files[0], range);
      else if (mode === 'rotate') res = await rotatePdf(files[0], Number(angle));
      else res = await imagesToPdf(files);
      setMsg(`Done! Downloaded ${res.pages} page(s) (${(res.bytes / 1024).toFixed(1)} KB).`);
    } catch (err) {
      setMsg(err.message || 'Could not process file.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div>
        <h1 className="text-2xl font-extrabold">{meta[0]}</h1>
        <p className="mt-1 text-sm text-slate-600">{meta[1]}</p>
      </div>

      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-8 text-center hover:border-indigo-500">
        <Upload className="text-indigo-700" size={28} />
        <span className="mt-2 text-sm font-semibold text-slate-800">
          {files.length ? `${files.length} file(s) selected` : mode === 'images' ? 'Choose JPG/PNG images' : 'Choose PDF file(s)'}
        </span>
        <span className="mt-1 text-xs text-slate-500">Processed locally — never uploaded</span>
        <input
          type="file"
          className="hidden"
          multiple={mode === 'merge' || mode === 'images'}
          accept={mode === 'images' ? 'image/jpeg,image/png' : 'application/pdf'}
          onChange={(e) => setFiles(Array.from(e.target.files || []))}
        />
      </label>

      {mode === 'split' && (
        <label className="block text-sm font-semibold">
          Pages to extract (e.g. 1-3, 5)
          <input value={range} onChange={(e) => setRange(e.target.value)} className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 text-sm" />
        </label>
      )}

      {mode === 'rotate' && (
        <label className="block text-sm font-semibold">
          Rotation angle
          <select value={angle} onChange={(e) => setAngle(e.target.value)} className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm">
            <option value={90}>90° Clockwise</option>
            <option value={180}>180° Upside Down</option>
            <option value={270}>270° Counter-Clockwise</option>
          </select>
        </label>
      )}

      <button
        type="button"
        disabled={!files.length || busy}
        onClick={run}
        className="h-11 w-full rounded-xl bg-indigo-700 text-sm font-bold text-white hover:bg-indigo-800 disabled:opacity-50"
      >
        {busy ? 'Processing locally…' : 'Process & Download PDF'}
      </button>

      {msg && <p className="rounded-lg bg-slate-100 p-3 text-xs font-medium text-slate-800">{msg}</p>}

      <div className="flex items-center gap-2 text-xs text-emerald-800">
        <ShieldCheck size={15} /> Zero uploads. Works even offline once loaded.
      </div>
    </div>
  );
}
