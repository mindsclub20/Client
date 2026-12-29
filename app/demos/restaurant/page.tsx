import type { Metadata } from "next";
import DemoPage from "../DemoPage";

export const metadata: Metadata = {
  title: "Restaurant Website Demo | MAXWEB",
  description: "Explore a warm, modern restaurant website concept by MAXWEB, designed around seasonal food, hospitality and reservations.",
  alternates: { canonical: "/demos/restaurant" },
};

export default function RestaurantDemo() {
  return <DemoPage variant="restaurant" />;
}
