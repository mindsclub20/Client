import Script from "next/script";
import { SITE_SOURCE_HTML } from "@/lib/generated-site-source";

const source = SITE_SOURCE_HTML;

// Replace Joshua co-founder block with B.V. Shyam Sundar only.
const cofounderSection =
  /<section id="cofounder">[\s\S]*?<\/section>/i;
const cofounderReplacement = `<section id="cofounder"><div class="wrap"><h2>Co-founder</h2><p class="lead">Also happy to talk with you about your project.</p>
<div class="team solo"><div><div class="dp"><svg><use href="#u"/></svg></div><b>B.V. Shyam Sundar</b><span>Co-founder</span></div></div></div></section>`;
const withoutJoshua = source.replace(cofounderSection, cofounderReplacement);

const body = withoutJoshua.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? "";
const markup = body
  .replace(/<title>[\s\S]*?<\/title>/gi, "")
  .replace(/<link\b[^>]*>/gi, "")
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
  .replaceAll(
    "https://grocery-shop-demo-1.preview.emergentagent.com/?utm_source=share",
    "/demos/restaurant"
  )
  .replaceAll(
    "https://maxweb-website-and-game--charan4950ch.replit.app/",
    "/demos/business"
  )
  .replaceAll(
    "https://12103977-76b7-4e76-b153-b637d396fe70-00-quoy5txei5k3.sisko.replit.dev/",
    "/demos/portfolio"
  )
  .replaceAll('target="_blank" rel="noopener"', "")
  .replaceAll("Grocery shop demo", "Restaurant Website")
  .replaceAll("MAXWEB website and game", "Business Landing Page")
  .replaceAll("Second live demo", "Creative Portfolio")
  .replaceAll(
    "A live demo of an online grocery shop website.",
    "Warm hospitality UI — menu, story and reservation-style sections."
  )
  .replaceAll(
    "A live demo of a website with a built-in game.",
    "Cool corporate UI — services, outcomes and enquiry-focused layout."
  )
  .replaceAll(
    "Another website we built, open it and try it.",
    "Soft creative UI — selected work, personality and contact."
  )
  .replaceAll(
    "Another website built by MAXWEB.",
    "Soft creative UI — selected work, personality and contact."
  )
  // Official Instagram
  .replaceAll("https://instagram.com/maxweb5500", "https://www.instagram.com/maxweb.in/")
  .replaceAll("Instagram @maxweb5500", "Instagram @maxweb.in")
  .replaceAll("maxweb5500", "maxweb.in")
  // Brand spelling: MAXWEB → MAXXWEB (do not touch maxweb.in domain/handle)
  .replaceAll("MAXWEB", "MAXXWEB")
  .replaceAll("Maxweb", "Maxxweb");

export default function HomePage() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: markup }} />
      <footer style={{ padding: "24px", textAlign: "center", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <a
          href="https://www.instagram.com/maxweb.in/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow MAXXWEB on Instagram @maxweb.in"
          style={{ color: "inherit", textDecoration: "none", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 8 }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.9.2 2.3.4.6.2 1 .5 1.5 1 .4.4.7.9 1 1.5.2.4.4 1.1.4 2.3.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.9-.4 2.3-.2.6-.5 1-1 1.5-.4.4-.9.7-1.5 1-.4.2-1.1.4-2.3.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.9-.2-2.3-.4-.6-.2-1-.5-1.5-1-.4-.4-.7-.9-1-1.5-.2-.4-.4-1.1-.4-2.3C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.2-1.9.4-2.3.2-.6.5-1 1-1.5.4-.4.9-.7 1.5-1 .4-.2 1.1-.4 2.3-.4C8.4 2.2 8.8 2.2 12 2.2m0-2.2C8.7 0 8.3 0 7 0 5.7.1 4.9.2 4.1.5c-.8.3-1.5.7-2.2 1.4C1.2 2.6.8 3.3.5 4.1.2 4.9.1 5.7 0 7 0 8.3 0 8.7 0 12s0 3.7.1 5c.1 1.3.2 2.1.5 2.9.3.8.7 1.5 1.4 2.2.7.7 1.4 1.1 2.2 1.4.8.3 1.6.4 2.9.5 1.3.1 1.7.1 5 .1s3.7 0 5-.1c1.3-.1 2.1-.2 2.9-.5.8-.3 1.5-.7 2.2-1.4.7-.7 1.1-1.4 1.4-2.2.3-.8.4-1.6.5-2.9.1-1.3.1-1.7.1-5s0-3.7-.1-5c-.1-1.3-.2-2.1-.5-2.9-.3-.8-.7-1.5-1.4-2.2C21.4 1.2 20.7.8 19.9.5 19.1.2 18.3.1 17 0 15.7 0 15.3 0 12 0z"/>
            <path d="M12 5.8A6.2 6.2 0 1 0 12 18.2 6.2 6.2 0 1 0 12 5.8zm0 10.2a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-10.5a1.4 1.4 0 1 1-2.9 0 1.4 1.4 0 0 1 2.9 0z"/>
          </svg>
          Instagram · @maxweb.in
        </a>
      </footer>
      <Script src="/js/script.js" strategy="afterInteractive" />
      <Script src="/js/auth.js" strategy="afterInteractive" />
    </>
  );
}
