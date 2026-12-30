import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

/** Alias for client dashboard; protection lives on /client. */
export default function DashboardPage() {
  redirect("/client");
}
