import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import PdfToolPage from './pages/PdfToolPage.jsx';
import CompressPage from './pages/CompressPage.jsx';
import PassportPage from './pages/PassportPage.jsx';
import { About, Contact, Privacy, Terms } from './pages/TrustPages.jsx';
import { COMPRESS_TARGETS, PASSPORT_SPECS } from './data/specs.js';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/merge-pdf" element={<PdfToolPage mode="merge" />} />
          <Route path="/split-pdf" element={<PdfToolPage mode="split" />} />
          <Route path="/rotate-pdf" element={<PdfToolPage mode="rotate" />} />
          <Route path="/images-to-pdf" element={<PdfToolPage mode="images" />} />
          <Route path="/compress-image" element={<CompressPage />} />
          {COMPRESS_TARGETS.map((c) => (
            <Route key={c.slug} path={`/${c.slug}`} element={<CompressPage initialKb={c.maxKb} heading={`Compress Image ${c.label}`} desc={c.desc} />} />
          ))}
          <Route path="/passport-photo" element={<PassportPage />} />
          {PASSPORT_SPECS.map((s) => (
            <Route key={s.slug} path={`/${s.slug}`} element={<PassportPage spec={s} />} />
          ))}
          <Route path="/about" element={<About />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
