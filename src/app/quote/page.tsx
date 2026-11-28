import type { Metadata } from "next";
import GetQuotePage from "@/components/quote/GetQuotePage";
import Footer from "@/components/home/Footer";
import { quoteShareMetadata } from "@/lib/seo";

export const metadata: Metadata = quoteShareMetadata();

export default function QuotePage() {
  return (
    <>
      <GetQuotePage />
      <Footer showCtaBanner={false} />
    </>
  );
}
