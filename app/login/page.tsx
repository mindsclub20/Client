import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

/** Clean login URL; auth is handled by existing Authgear flow. */
export default function LoginPage() {
  redirect("/api/auth/authgear/start");
}
