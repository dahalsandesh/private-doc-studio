import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Camera, FilePlus2, ImageDown, RotateCw, Scissors, ShieldCheck, Images } from 'lucide-react';
import { COMPRESS_TARGETS, PASSPORT_SPECS } from '../data/specs.js';

export default function Home() {
  useEffect(() => {
    document.title = 'PrivateDoc Studio — Free Offline PDF & Passport Photo Tools (No Upload)';
  }, []);

  const cards = [
    ['/merge-pdf', FilePlus2, 'Merge PDFs', 'Combine multiple PDFs into one file locally — zero uploads.'],
    ['/split-pdf', Scissors, 'Split / Extract PDF', 'Pull exact pages (e.g. 1-3, 5) out of any PDF instantly.'],
    ['/rotate-pdf', RotateCw, 'Rotate PDF', 'Fix upside-down or sideways scanned pages permanently.'],
    ['/images-to-pdf', Images, 'Images to PDF', 'Turn JPG/PNG photos into a single crisp PDF document.'],
    ['/compress-image', ImageDown, 'Exact-KB Compressor', 'Shrink photos under 50KB, 100KB, 200KB, 240KB, or 1MB.'],
    ['/passport-photo', Camera, 'Passport & Visa Photo', 'Crop US, UK, Canada, Schengen, AU & India ID photos + 4×6" sheet.'],
  ];

  return (
    <div className="space-y-10">
      <section className="rounded-3xl border border-slate-200 bg-white px-6 py-10 text-center shadow-sm sm:px-10 sm:py-14">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
          <ShieldCheck size={14} /> Zero Server Uploads · 100% Private In Browser
        </span>
        <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
          PDF, Passport Photo &amp; Exact-KB Tools — Private by Design
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-600 sm:text-base">
          Keep your passports, visas, tax PDFs, and ID scans off random servers. Everything runs locally on your iPhone, iPad, or desktop browser.
        </p>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map(([to, Icon, title, desc]) => (
          <Link key={to} to={to} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-500 hover:shadow-md">
            <Icon className="text-indigo-700" size={24} />
            <h2 className="mt-3 text-base font-bold group-hover:text-indigo-700">{title}</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">{desc}</p>
          </Link>
        ))}
      </div>

      <section className="space-y-3">
        <h2 className="text-lg font-bold">Exact-KB Upload Limit Shortcuts</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {COMPRESS_TARGETS.map((c) => (
            <Link key={c.slug} to={`/${c.slug}`} className="rounded-xl border border-slate-200 bg-white p-4 text-xs hover:border-indigo-500">
              <div className="font-bold text-slate-900">Compress Image {c.label}</div>
              <p className="mt-1 text-slate-500">{c.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold">Country Passport &amp; Visa Photo Sizes</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PASSPORT_SPECS.map((s) => (
            <Link key={s.slug} to={`/${s.slug}`} className="rounded-xl border border-slate-200 bg-white p-4 text-xs hover:border-indigo-500">
              <div className="font-bold text-slate-900">{s.country}</div>
              <p className="mt-1 text-slate-500">{s.notes}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
