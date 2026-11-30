import { notFound } from "next/navigation";

/** Any unknown URL under /en or /fr shows the translated 404 page. */
export default function CatchAll() {
  notFound();
}
