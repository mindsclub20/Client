import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service | MAXXWEB",
  description:
    "Terms for website design, development and branding services provided by MAXXWEB.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: "48px 24px", fontFamily: "Manrope, system-ui, sans-serif", lineHeight: 1.6, color: "#e8eef8", background: "#0a1628", minHeight: "100vh" }}>
      <p><Link href="/" style={{ color: "#2fb5ae" }}>← MAXXWEB</Link></p>
      <h1 style={{ fontFamily: "Instrument Serif, Georgia, serif", fontWeight: 400, fontSize: 36 }}>Terms of Service</h1>
      <p>Last updated: 30 December 2026</p>
      <p>By engaging MAXXWEB for website design, development or branding work, you agree to these terms.</p>
      <h2>Quotes and pricing</h2>
      <p>Packages start at ₹5,999. Final pricing depends on the confirmed project scope. Work begins after the quote is agreed and payment terms are confirmed.</p>
      <h2>Payments</h2>
      <p>Payment details are shared privately with your approved quote. Do not transfer funds against unofficial requests.</p>
      <h2>Deliverables</h2>
      <p>Deliverables and timelines are defined in the project quote. Scope changes may affect cost and schedule.</p>
      <h2>Warranty</h2>
      <p>Where a free one-year warranty is included in your package, it covers agreed defect fixes related to the delivered work, not new features or third-party service outages.</p>
      <h2>Contact</h2>
      <p>Questions: use WhatsApp from the homepage or Instagram <a href="https://www.instagram.com/maxweb.in/" target="_blank" rel="noopener noreferrer" style={{ color: "#2fb5ae" }}>@maxweb.in</a>.</p>
    </main>
  );
}
