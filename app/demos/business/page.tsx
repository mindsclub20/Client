import type { Metadata } from "next";
import DemoPage from "../DemoPage";

export const metadata: Metadata = {
  title: "Business Website Demo | MAXWEB",
  description: "Explore a business landing page concept by MAXWEB, showcasing strategy, design and digital services.",
  alternates: { canonical: "/demos/business" },
};

export default function BusinessDemo() {
  return <DemoPage variant="business" />;
}
