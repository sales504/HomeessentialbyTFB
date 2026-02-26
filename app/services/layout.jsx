export const metadata = {
  title: 'Our Services | The Furnishing Boutique by Parul - Home Solutions',
  description:
    'Explore the services offered by The Furnishing Boutique by Parul. From custom home styling to personalized consultations, we help you create elegant spaces.',
  keywords: [
    'TFB services',
    'home services',
    'home styling consultation',
    'interior design advice',
    'custom home decor',
    'professional design services',
    'elegant home solutions',
    'The Furnishing Boutique services',
    'home transformation',
    'luxury home styling',

    'personal design consultation',
  ],
  openGraph: {
    title: 'Our Services | The Furnishing Boutique by Parul',
    description:
      'Discover our services designed to transform your home into an elegant, comfortable space.',
    url: 'https://homeessentialsbytfb.com/services',
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: 'https://d33609liqwio9r.cloudfront.net/2026-02-26T07:42:54.496Z-Logo-tfb.png',
        width: 1200,
        height: 630,
        alt: 'The Furnishing Boutique - Our Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Services | The Furnishing Boutique',
    description:
      'Home styling and interior consultation services for elegant living',
    images: [
      'https://d33609liqwio9r.cloudfront.net/2026-02-26T07:42:54.496Z-Logo-tfb.png',
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ServicesLayout({ children }) {
  return children;
}
