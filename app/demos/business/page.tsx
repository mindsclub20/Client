import type { Metadata } from "next";
import DemoPage from "../DemoPage";

export const metadata: Metadata = {
  title: "Business Website Demo",
  description:
    "Business landing page concept by MAXXWEB — services, outcomes and enquiry-focused layout.",
  alternates: { canonical: "/demos/business" },
};

export default function BusinessDemo() {
  return <DemoPage variant="business" />;
}
