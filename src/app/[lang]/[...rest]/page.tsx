import { notFound } from "next/navigation";

/** Any unknown address under /hi or /en shows the hospital's own 404 page. */
export default function CatchAll() {
  notFound();
}
