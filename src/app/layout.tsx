import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Inter, Playfair_Display } from 'next/font/google';
import TawkToScript from '@/components/TawkToScript';
import WhatsAppChatFab from '@/components/WhatsAppChatFab';
import SiteHeader from '@/components/nav/SiteHeader';
import MobileQuoteTab from '@/components/nav/MobileQuoteTab';
import NavigationLoader from '@/components/common/NavigationLoader';
import { homeShareMetadata, organizationAndLocalBusinessJsonLd, siteOrigin } from '@/lib/seo';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });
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
    default: "Brandsface | Custom Packaging Solutions for USA Businesses",
    template: "%s",
  },
  description:
    "Brandsface is a custom packaging company serving brands across the USA with custom boxes, rigid boxes, folding cartons, pouches, and printed packaging.",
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
    <html lang="en">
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
      <body className={`${inter.className} ${playfair.variable}`}>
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
