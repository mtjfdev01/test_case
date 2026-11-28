import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/home/Footer";
import PageHero from "@/components/hero/PageHero";
import { supportShareMetadata } from "@/lib/seo";

export const metadata: Metadata = supportShareMetadata();

export default function SupportPage() {
  return (
    <main className="min-h-screen bg-[var(--primary-cream)]">
      <PageHero
        eyebrow="Help"
        title="Support"
        description="We are here for questions about quotes, specifications, timelines, and after-sales support."
        primaryCta={{ label: "Get a quote", href: "/quote" }}
        secondaryCta={{ label: "About Brandsface", href: "/about" }}
        image={{ src: "/assets/images/hero_main.png", alt: "Brandsface support" }}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Support" }]}
      />

      <section className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 sm:py-16">
        <div className="rounded-2xl border border-[var(--dark-primary-green)]/10 bg-white p-6 shadow-[0_18px_50px_rgba(19,47,43,0.08)] sm:p-8 lg:p-10">
          <h2 className="text-xl font-bold text-[var(--dark-primary-green)] sm:text-2xl">Contact Us Directly</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--dark-primary-green)]/80">
            Have questions about artwork specs, dieline templates, MOQ, production schedules, or sample orders? Reach out to our packaging team through any of the channels below.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--dark-primary-green)]/10 bg-[#f9f8f5] p-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--dark-primary-green)]/60">Email</span>
              <p className="mt-1 text-base font-semibold text-[var(--dark-primary-green)]">
                <a href="mailto:info@Brandsface.com" className="hover:underline">info@Brandsface.com</a>
              </p>
              <p className="mt-1 text-xs text-[var(--dark-primary-green)]/70">Response within 24 hours</p>
            </div>

            <div className="rounded-xl border border-[var(--dark-primary-green)]/10 bg-[#f9f8f5] p-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--dark-primary-green)]/60">United States Phone</span>
              <p className="mt-1 text-base font-semibold text-[var(--dark-primary-green)]">
                <a href="tel:+16038250565" className="hover:underline">+1 (603) 825-0565</a>
              </p>
              <p className="mt-1 text-xs text-[var(--dark-primary-green)]/70">US client inquiries</p>
            </div>

            <div className="rounded-xl border border-[var(--dark-primary-green)]/10 bg-[#f9f8f5] p-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--dark-primary-green)]/60">Direct &amp; WhatsApp</span>
              <p className="mt-1 text-base font-semibold text-[var(--dark-primary-green)]">
                <a href="https://wa.me/923000337680" target="_blank" rel="noopener noreferrer" className="hover:underline">+92 300 0337680</a>
              </p>
              <p className="mt-1 text-xs text-[var(--dark-primary-green)]/70">Quick chat &amp; order updates</p>
            </div>

            <div className="rounded-xl border border-[var(--dark-primary-green)]/10 bg-[#f9f8f5] p-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--dark-primary-green)]/60">Registered Office</span>
              <p className="mt-1 text-base font-semibold text-[var(--dark-primary-green)]">
                Nazimabad, Karachi PK.
              </p>
              <p className="mt-1 text-xs text-[var(--dark-primary-green)]/70">Brandsface (SMC-PRIVATE) LIMITED</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/quote"
              className="inline-flex rounded-full bg-[var(--light-green)] px-6 py-3 text-sm font-bold text-[var(--primary-btn-text)] shadow-sm transition hover:brightness-110"
            >
              Request a Custom Quote
            </Link>
            <Link
              href="/about"
              className="inline-flex rounded-full border border-[var(--dark-primary-green)]/20 bg-[var(--dark-primary-green)]/5 px-6 py-3 text-sm font-semibold text-[var(--dark-primary-green)] transition hover:bg-[var(--dark-primary-green)]/10"
            >
              About Brandsface
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
