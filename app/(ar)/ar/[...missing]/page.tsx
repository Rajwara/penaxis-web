import { notFound } from "next/navigation";

// Unknown URLs render this group's branded not-found page (the site has two
// root layouts, English and Arabic, so there is no top-level 404).
export default function Missing() {
  notFound();
}
