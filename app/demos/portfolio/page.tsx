import type { Metadata } from "next";
import DemoPage from "../DemoPage";

export const metadata: Metadata = {
  title: "Creative Portfolio Demo",
  description:
    "Creative portfolio concept by MAXXWEB — selected work, visual identity and contact.",
  alternates: { canonical: "/demos/portfolio" },
};

export default function PortfolioDemo() {
  return <DemoPage variant="portfolio" />;
}
