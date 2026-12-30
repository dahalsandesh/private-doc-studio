import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Camera, Check, FilePlus2, ImageDown, Images, Lock, RotateCw, Scissors } from 'lucide-react';
import { COMPRESS_TARGETS, PASSPORT_SPECS } from '../data/specs.js';

const FLAGS = {
  'us-passport-photo-2x2-maker': '🇺🇸',
  'uk-passport-photo-35x45mm-maker': '🇬🇧',
  'canada-passport-photo-50x70mm-maker': '🇨🇦',
  'schengen-visa-photo-35x45mm-maker': '🇪🇺',
  'australia-passport-photo-maker': '🇦🇺',
  'india-passport-visa-photo-maker': '🇮🇳',
};

export default function Home() {
  useEffect(() => {
    document.title = 'PrivateDoc — Free Private PDF, Photo Compressor & Passport Photo Tools';
  }, []);

  const cards = [
    ['/merge-pdf', FilePlus2, 'Merge PDFs', 'Put multiple PDF files together into one.', 'bg-blue-50 text-blue-700 border-blue-200'],
    ['/compress-image', ImageDown, 'Shrink Photo Size', 'Make any photo under 50KB, 200KB, or 1MB.', 'bg-emerald-50 text-emerald-700 border-emerald-200'],
    ['/passport-photo', Camera, 'Passport & Visa Photo', 'Crop official ID sizes + printable 4×6" sheet.', 'bg-violet-50 text-violet-700 border-violet-200'],
    ['/split-pdf', Scissors, 'Pull Out PDF Pages', 'Keep only the pages you need (e.g. 1–3).', 'bg-amber-50 text-amber-700 border-amber-200'],
    ['/images-to-pdf', Images, 'Photos to PDF', 'Turn phone pictures into one clean PDF.', 'bg-rose-50 text-rose-700 border-rose-200'],
    ['/rotate-pdf', RotateCw, 'Rotate PDF', 'Fix sideways or upside-down scans forever.', 'bg-slate-100 text-slate-700 border-slate-200'],
  ];

  return (
    <div className="space-y-12">
      {/* Trust-first hero with live visual card */}
      <section className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
            <Lock size={13} /> Private by design — files never leave your device
          </div>
          <h1 className="text-3xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl">
            Fix PDFs, shrink photos &amp; make passport photos safely.
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Perfect for visas, job forms, taxes, and IDs. Everything happens right inside your phone or laptop browser — nothing is ever uploaded to a server.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/compress-image" className="inline-flex items-center gap-2 rounded-2xl bg-blue-700 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-blue-800">
              Shrink a Photo <ArrowRight size={16} />
            </Link>
            <Link to="/passport-photo" className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-100">
              Make Passport Photo
            </Link>
          </div>
          <div className="flex flex-wrap gap-4 pt-1 text-xs font-medium text-slate-500">
            {['No signup', 'Works on iPhone Safari', 'Free & unlimited'].map((t) => (
              <span key={t} className="inline-flex items-center gap-1"><Check size={13} className="text-emerald-600" /> {t}</span>
            ))}
          </div>
        </div>

        {/* Visual Trust Card: Before / After + Passport Preview */}
        <div className="space-y-3 rounded-2xl bg-slate-50 p-5 lg:col-span-5">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Example · Photo Compression</div>
            <div className="mt-2.5 flex items-center justify-between gap-3">
              <div className="rounded-lg bg-rose-50 px-3 py-2 text-center">
                <div className="text-[10px] text-rose-600">Before</div>
                <div className="text-base font-extrabold text-rose-700">2.8 MB</div>
              </div>
              <ArrowRight className="text-slate-300" size={20} />
              <div className="rounded-lg bg-emerald-50 px-3 py-2 text-center">
                <div className="text-[10px] text-emerald-700">Ready to upload</div>
                <div className="text-base font-extrabold text-emerald-800">186 KB</div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
            <div className="relative flex h-14 w-12 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-blue-50/60">
              <div className="h-8 w-6 rounded-full border-2 border-dashed border-blue-500/70" />
            </div>
            <div className="text-xs">
              <div className="font-bold text-slate-900">Official head-size oval guide</div>
              <div className="text-slate-500">🇺🇸 US · 🇬🇧 UK · 🇨🇦 CA · 🇪🇺 EU · 🇦🇺 AU</div>
            </div>
          </div>
        </div>
      </section>

      {/* Colored Icon Tool Grid */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Pick a tool</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map(([to, Icon, title, desc, tone]) => (
            <Link key={to} to={to} className="group flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md">
              <span className={`flex h-11 w-11 items-center justify-center rounded-xl border ${tone}`}>
                <Icon size={21} />
              </span>
              <div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-700">{title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Country Flags */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Passport &amp; visa sizes by country</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PASSPORT_SPECS.map((s) => (
            <Link key={s.slug} to={`/${s.slug}`} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-blue-400">
              <span className="text-3xl leading-none">{FLAGS[s.slug] || '🌐'}</span>
              <div>
                <div className="text-sm font-bold text-slate-900">{s.shortName}</div>
                <div className="text-xs text-slate-500">{s.country}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Quick KB Limit Pills */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="text-sm font-bold text-slate-900">Common upload size limits</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {COMPRESS_TARGETS.map((c) => (
            <Link
              key={c.slug}
              to={`/${c.slug}`}
              className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-500 hover:bg-blue-50 hover:text-blue-800"
            >
              {c.label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
