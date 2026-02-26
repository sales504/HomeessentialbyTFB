export const metadata = {
  title:
    'Collections | The Furnishing Boutique by Parul - Shop Premium Home Essentials',
  description:
    'Browse our curated collections of premium home essentials. Discover bedspreads, towels, rugs, table linens, and home accents that combine elegance with functionality.',
  keywords: [
    'TFB collections',
    'Home Essentials by TFB',
    'home collections',
    'bedspreads online',
    'premium towels rugs',
    'table linens',
    'luxury home accents',
    'cushions pillows',
    'bed linens online',
    'home decor collection',
    'buy home essentials',
    'premium home products',
  ],
  openGraph: {
    title: 'Collections | The Furnishing Boutique by Parul',
    description:
      'Explore our thoughtfully curated collections of premium home essentials and elegant decor.',
    url: 'https://homeessentialsbytfb.com/collections',
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: 'https://d33609liqwio9r.cloudfront.net/2026-02-26T07:42:54.496Z-Logo-tfb.png',
        width: 1200,
        height: 630,
        alt: 'The Furnishing Boutique - Collections',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Collections | The Furnishing Boutique',
    description: 'Premium home essentials and elegant home decor collections',
    images: [
      'https://d33609liqwio9r.cloudfront.net/2026-02-26T07:42:54.496Z-Logo-tfb.png',
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function CollectionsLayout({ children }) {
  return children;
}
