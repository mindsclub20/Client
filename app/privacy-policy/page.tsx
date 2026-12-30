import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | MAXXWEB",
  description:
    "How MAXXWEB handles contact details, project information and website data for clients in India.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: "48px 24px", fontFamily: "Manrope, system-ui, sans-serif", lineHeight: 1.6, color: "#e8eef8", background: "#0a1628", minHeight: "100vh" }}>
      <p><Link href="/" style={{ color: "#2fb5ae" }}>← MAXXWEB</Link></p>
      <h1 style={{ fontFamily: "Instrument Serif, Georgia, serif", fontWeight: 400, fontSize: 36 }}>Privacy Policy</h1>
      <p>Last updated: 30 December 2026</p>
      <p>MAXXWEB provides website design, development and branding services. This page explains how we handle information you share with us.</p>
      <h2>What we collect</h2>
      <p>We collect details you send us for project work — such as your name, email, phone number, business name and project requirements — through WhatsApp, email, forms or the client portal.</p>
      <h2>How we use it</h2>
      <p>We use this information only to respond to enquiries, prepare quotes, deliver projects and provide support. We do not sell your personal information.</p>
      <h2>Chat and assistant</h2>
      <p>Messages sent through the on-site assistant may be reviewed by the MAXXWEB team so we can improve replies and follow up on project requests.</p>
      <h2>Account access</h2>
      <p>Client portal access uses secure sign-in. You should keep your login details private.</p>
      <h2>Contact</h2>
      <p>Questions about privacy: message us on WhatsApp from the homepage contact section or via Instagram <a href="https://www.instagram.com/maxweb.in/" target="_blank" rel="noopener noreferrer" style={{ color: "#2fb5ae" }}>@maxweb.in</a>.</p>
    </main>
  );
}
