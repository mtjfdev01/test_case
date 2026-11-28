import type { Metadata } from "next";
import AuditRequestPage from "@/components/audit/AuditRequestPage";
import { auditShareMetadata } from "@/lib/seo";

export const metadata: Metadata = auditShareMetadata();

export default function AuditPage() {
  return <AuditRequestPage />;
}
