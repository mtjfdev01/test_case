import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Playfair_Display, Source_Sans_3 } from 'next/font/google';
import TawkToScript from '@/components/TawkToScript';
import WhatsAppChatFab from '@/components/WhatsAppChatFab';
import SiteHeader from '@/components/nav/SiteHeader';
import MobileQuoteTab from '@/components/nav/MobileQuoteTab';
import NavigationLoader from '@/components/common/NavigationLoader';
import { homeShareMetadata, organizationAndLocalBusinessJsonLd, siteOrigin } from '@/lib/seo';
import './globals.css';

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});
const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700', '800', '900'],
  variable: '--font-playfair',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#132f2b',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin()),
  title: {
    default: "Custom Printed Boxes & Packaging for U.S. Brands | BrandsFace",
    template: "%s",
  },
  description:
    "Get custom printed boxes and packaging for your U.S. business. Explore folding cartons, rigid gift boxes, corrugated mailers, and pouches. Request a quote.",
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18488186746"
          strategy="afterInteractive"
        />
        <Script id="google-gtag-aw" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18488186746');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationAndLocalBusinessJsonLd()),
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className={`${sourceSans.className} ${sourceSans.variable} ${playfair.variable}`}
      >
        <NavigationLoader />
        <SiteHeader />
        {children}
        <TawkToScript />
        <WhatsAppChatFab />
        <MobileQuoteTab />
      </body>
    </html>
  );
}
