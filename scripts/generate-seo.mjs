import fs from 'fs';
import path from 'path';
import { PASSPORT_SPECS, COMPRESS_TARGETS } from '../src/data/specs.js';

const SITE_URL = (process.env.SITE_URL || 'https://pdf.dahalsandesh.com.np').replace(/\/+$/, '');
const today = new Date().toISOString().slice(0, 10);

const urls = [
  '/',
  '/merge-pdf',
  '/split-pdf',
  '/rotate-pdf',
  '/images-to-pdf',
  '/compress-image',
  '/passport-photo',
  '/about',
  '/privacy',
  '/terms',
  '/contact',
  ...PASSPORT_SPECS.map((s) => `/${s.slug}`),
  ...COMPRESS_TARGETS.map((c) => `/${c.slug}`),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE_URL}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;

const pubDir = path.resolve(process.cwd(), 'public');
fs.mkdirSync(pubDir, { recursive: true });
fs.writeFileSync(path.join(pubDir, 'sitemap.xml'), sitemap, 'utf8');
fs.writeFileSync(path.join(pubDir, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`, 'utf8');
console.log(`Generated sitemap.xml (${urls.length} URLs)`);
