import type { Metadata } from "next";
import DemoPage from "../DemoPage";

export const metadata: Metadata = {
  title: "Creative Portfolio Demo | MAXWEB",
  description: "Explore a creative portfolio website concept by MAXWEB, featuring selected work, visual identity and contact sections.",
  alternates: { canonical: "/demos/portfolio" },
};

export default function PortfolioDemo() {
  return <DemoPage variant="portfolio" />;
}
