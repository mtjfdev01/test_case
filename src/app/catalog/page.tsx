import type { Metadata } from "next";
import CatalogPage from "@/components/catalog/CatalogPage";
import { catalogShareMetadata } from "@/lib/seo";

export const metadata: Metadata = catalogShareMetadata();

export default function CatalogRoutePage() {
  return <CatalogPage />;
}
