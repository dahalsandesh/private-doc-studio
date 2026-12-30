export const PASSPORT_SPECS = [
  { slug: 'us-passport-photo-2x2-maker', country: 'United States (Passport / Visa)', shortName: 'US 2×2"', widthMm: 50.8, heightMm: 50.8, pxW: 600, pxH: 600, maxKb: 240, notes: '2 × 2 inches (51 × 51 mm) · White/off-white background · Digital upload max 240 KB.' },
  { slug: 'uk-passport-photo-35x45mm-maker', country: 'United Kingdom (Passport)', shortName: 'UK 35×45mm', widthMm: 35, heightMm: 45, pxW: 600, pxH: 771, maxKb: 10000, notes: '35 × 45 mm · Plain light grey/cream background · Head 29–34 mm.' },
  { slug: 'canada-passport-photo-50x70mm-maker', country: 'Canada (Passport)', shortName: 'Canada 50×70mm', widthMm: 50, heightMm: 70, pxW: 600, pxH: 840, maxKb: 4000, notes: '50 × 70 mm · Plain white/light background · Neutral expression.' },
  { slug: 'schengen-visa-photo-35x45mm-maker', country: 'Schengen / EU Visa', shortName: 'Schengen 35×45mm', widthMm: 35, heightMm: 45, pxW: 600, pxH: 771, maxKb: 500, notes: '35 × 45 mm · Light grey/white background · 70–80% face coverage.' },
  { slug: 'australia-passport-photo-maker', country: 'Australia (Passport)', shortName: 'AU 35×45mm', widthMm: 35, heightMm: 45, pxW: 600, pxH: 771, maxKb: 3000, notes: '35 × 45 mm (min 35×45, max 40×50 mm) · Plain light background.' },
  { slug: 'india-passport-visa-photo-maker', country: 'India (Passport / e-Visa)', shortName: 'India 2×2"', widthMm: 50.8, heightMm: 50.8, pxW: 600, pxH: 600, maxKb: 300, notes: '2 × 2 inches (51 × 51 mm) · White background · Digital e-Visa under 300 KB.' },
];

export const COMPRESS_TARGETS = [
  { slug: 'compress-image-to-50kb', label: 'Under 50 KB', maxKb: 50, desc: 'Ideal for strict government exam, visa, and portal avatar uploads.' },
  { slug: 'compress-image-to-100kb', label: 'Under 100 KB', maxKb: 100, desc: 'Common limit for signature scans, resumes, and application portals.' },
  { slug: 'compress-image-to-200kb', label: 'Under 200 KB', maxKb: 200, desc: 'Matches US/EU visa, job application, and ID card upload limits.' },
  { slug: 'compress-image-to-240kb-us-visa', label: 'Under 240 KB (US Visa)', maxKb: 240, desc: 'Exact U.S. Department of State DS-160 & DV Lottery photo file limit.' },
  { slug: 'compress-image-to-500kb', label: 'Under 500 KB', maxKb: 500, desc: 'Balanced sharpness for passport scans, receipts, and email attachments.' },
  { slug: 'compress-image-to-1mb', label: 'Under 1 MB', maxKb: 1024, desc: 'High-quality reduction for USCIS, banking, and real-estate document uploads.' },
];
