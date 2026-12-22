import { redirect } from "next/navigation";
import { studio } from "@/lib/studio";

/** The bare address has no invitation of its own: send visitors to the studio. */
export default function Home() {
  redirect(studio.url);
}
