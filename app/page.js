import Image from 'next/image';
import Intro from './_components/Intro';
import HeroButton from './_components/HeroButton';
import Share from './_components/Share';
import FeaturedCollection from './_components/FeaturedCollection';
import PrimaryButton from './_components/PrimaryButton';
import Philosophy from './_components/Philosophy';
import Testimonial from './_components/Testimonial';
import ImageSlider from './_components/ImageSlider';

export const metadata = {
  title: 'Home Essentials & Premium Decor | The Furnishing Boutique by Parul',
  description:
    'Welcome to The Furnishing Boutique by Parul. Discover curated home essentials including luxury bedspreads, soft towels, elegant rugs, and fine table linens. Modern home decor for elegant living in Panipat.',
  keywords: [
    'home essentials',
    'bedspreads online',
    'luxury bedding',
    'table linens',
    'home decor',
    'premium home furnishings',
    'modern interior design',
    'home accents',
    'buy home essentials online',
    'elegant home styling',
  ],
  openGraph: {
    title: 'The Furnishing Boutique by Parul | Home Essentials',
    description:
      'Elevate your home with our curated collection of premium bedspreads, towels, rugs, and home accents. Modern elegance meets comfort.',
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
    title: 'The Furnishing Boutique - Premium Home Decor',
    description:
      'Luxury bedspreads, towels, rugs & home essentials for modern living',
    images: [
      'https://d33609liqwio9r.cloudfront.net/2026-02-26T07:42:54.496Z-Logo-tfb.png',
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Home() {
  return (
    <>
      {/* JSON-LD Schema for Products */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Home Essentials & Premium Decor',
            description:
              'Premium home essentials including bedspreads, towels, rugs, and table linens',
            url: 'https://homeessentialsbytfb.com',
            offers: {
              '@type': 'AggregateOffer',
              availability: 'https://schema.org/InStock',
              priceCurrency: 'INR',
              price: '999',
              offerCount: '50',
            },
          }),
        }}
      />

      {/* Hero Section with Image Slider */}
      <div className="relative w-full h-[calc(100vh-75px)] overflow-hidden">
        {/* Image Slider Background */}
        <ImageSlider />

        {/* Elegant Overlay */}
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-b from-black/40 via-black/30 to-black/50 z-10"></div>

        {/* <div
          className="absolute top-1/3 right-10 md:right-24 opacity-25 z-20"
          style={{ animationDelay: '1s' }}
        >
          <Image
            src="/leaf-ornament.svg"
            alt=""
            width={60}
            height={60}
            className="animate-float"
          />
        </div> */}
        {/* <div
          className="absolute bottom-1/4 left-16 md:left-32 opacity-20 z-20"
          style={{ animationDelay: '2s' }}
        >
          <Image
            src="/fabric-pattern.svg"
            alt=""
            width={80}
            height={80}
            className="animate-rotate"
          />
        </div> */}
      </div>

      {/* Brand Intro Section */}
      <Intro />

      {/* Featured Collection Section */}
      <FeaturedCollection />

      {/* Testimonials Section */}
      <Testimonial />

      {/* Philosophy Section */}
      <Philosophy />
    </>
  );
}
