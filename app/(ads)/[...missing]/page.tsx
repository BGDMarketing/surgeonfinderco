import { notFound } from "next/navigation";

/* With two root layouts there is no single root 404, so unmatched addresses land here. */
export default function Missing() {
  notFound();
}
