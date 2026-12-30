import React, { useEffect } from 'react';
const Wrap = ({ title, children }) => {
  useEffect(() => { document.title = `${title} — PrivateDoc Studio`; }, [title]);
  return (
    <article className="mx-auto max-w-3xl space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 shadow-sm sm:p-8">
      <h1 className="text-2xl font-extrabold text-slate-900">{title}</h1>
      {children}
    </article>
  );
};
export const About = () => <Wrap title="About PrivateDoc Studio"><p>PrivateDoc Studio provides free, zero-upload PDF editing, exact-KB photo compression, and passport/visa photo cropping directly in your browser. Sensitive documents stay strictly on your own device.</p></Wrap>;
export const Privacy = () => <Wrap title="Privacy Policy"><p><strong>No uploads:</strong> All PDF and image processing executes locally in your browser using JavaScript and Canvas. We never store, inspect, or transmit your documents.</p><p><strong>Cookies &amp; Ads:</strong> Third-party vendors including Google may use cookies to serve relevant ads. You can opt out in Google Ads Settings.</p></Wrap>;
export const Terms = () => <Wrap title="Terms of Service"><p>Tools are provided free “as is”. Always confirm official government portal photo specs (lighting, background, head size) before submitting official passport or visa applications.</p></Wrap>;
export const Contact = () => <Wrap title="Contact"><p>Questions or new country photo specs? Email <strong>support@privatedocstudio.com</strong>.</p></Wrap>;
