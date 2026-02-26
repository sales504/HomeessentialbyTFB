export const metadata = {
  title: 'Contact Us | The Furnishing Boutique by Parul - Get in Touch',
  description:
    'Get in touch with The Furnishing Boutique by Parul. Email: sales@homeessentialsbytfb.com | Phone: +91 9812080444. Contact us for inquiries about our premium home essentials, custom orders, or collaborations. We are located in Panipat.',
  keywords: [
    'TFB contact',
    'Home Essentials by TFB',
    'contact us',
    'The Furnishing Boutique',
    'customer service',
    'custom orders',
    'Panipat boutique',
    'get in touch',
    'sales inquiry',
    'home essentials inquiry',
    'boutique collaboration',
    'contact Parul',
  ],
  openGraph: {
    title: 'Contact The Furnishing Boutique by Parul',
    description:
      'Reach out to us for any inquiries, custom orders, or collaboration opportunities.',
    url: 'https://homeessentialsbytfb.com/contact',
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: 'https://d33609liqwio9r.cloudfront.net/2026-02-26T07:42:54.496Z-Logo-tfb.png',
        width: 1200,
        height: 630,
        alt: 'Contact The Furnishing Boutique',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact The Furnishing Boutique',
    description: 'Get in touch for inquiries and custom orders',
    images: [
      'https://d33609liqwio9r.cloudfront.net/2026-02-26T07:42:54.496Z-Logo-tfb.png',
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ContactLayout({ children }) {
  return children;
}
