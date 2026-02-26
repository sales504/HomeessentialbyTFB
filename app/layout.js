import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Navbar from './_components/Navbar';
import Footer from './_components/Footer';
import WhatsApp from './_components/WhatsApp';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata = {
  title: 'The Furnishing Boutique by Parul | Premium Home Essentials & Decor',
  description:
    'Discover luxury home essentials from The Furnishing Boutique by Parul. Premium bedspreads, towels, rugs, table linens & home accents. Shop modern home decor in Panipat.',
  // icons: {
  //   icon: '/favicon.ico',
  // },
  keywords: [
    'home essentials',
    'The Furnishing Boutique',
    'TFB',
    'premium bedspreads',
    'luxury home decor',
    'modern home furnishings',
    'home essentials online',
    'Panipat home decor',
    'bedspreads towels rugs',
    'elegant home essentials',
  ],
  metadataBase: new URL('https://homeessentialsbytfb.com'),
  openGraph: {
    title: 'The Furnishing Boutique by Parul | Premium Home Essentials',
    description:
      'Elegant, modern home essentials that bring comfort and luxury to your space. Bedspreads, towels, rugs & more.',
    url: 'https://homeessentialsbytfb.com',
    siteName: 'The Furnishing Boutique by Parul',
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: 'https://d33609liqwio9r.cloudfront.net/2026-02-26T07:42:54.496Z-Logo-tfb.png',
        width: 1200,
        height: 630,
        alt: 'The Furnishing Boutique - Premium Home Essentials',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Furnishing Boutique by Parul',
    description: 'Luxury home essentials & modern decor for elegant living',
    images: [
      'https://d33609liqwio9r.cloudfront.net/2026-02-26T07:42:54.496Z-Logo-tfb.png',
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://homeessentialsbytfb.com',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/AmericanaStd.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          href="https://cdn.jsdelivr.net/npm/source-sans-pro@3.6.0/source-sans-pro.min.css"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
        <WhatsApp />
      </body>
    </html>
  );
}
