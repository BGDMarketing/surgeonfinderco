import type { Metadata } from "next";
import ProductsView from "@/components/views/ProductsView";

export const metadata: Metadata = {
  "title": "Products & Solutions",
  "description": "Surgical technology, equipment, services and practice resources from listed suppliers. For healthcare professionals.",
  "alternates": {
    "canonical": "/products/"
  }
};

export default function Page() {
  return <ProductsView />;
}
