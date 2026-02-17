'use client';

import Image from 'next/image';
import Link from 'next/link';
import AnimateOnScroll from './AnimateOnScroll';

export default function FeaturedCollection() {
  const items = [
    {
      id: 1,
      title: 'Luxury Bedsheets',
      image:
        'https://d33609liqwio9r.cloudfront.net/2026-02-15T14:04:28.841Z-bedsheet.jpg',
      link: '/collections',
    },
    {
      id: 2,
      title: 'Premium Cushions',
      image:
        'https://d33609liqwio9r.cloudfront.net/2026-02-15T13:46:19.107Z-elegant-modern-room-with-cozy-sofa-design-generated-by-ai.jpg',
      link: '/collections',
    },
    {
      id: 3,
      title: 'Elegant Table Runners',
      image:
        'https://d33609liqwio9r.cloudfront.net/2026-02-15T13:44:34.848Z-top-view-dining-tables-without-food.jpg',
      link: '/collections',
    },
    {
      id: 4,
      title: 'Soft Towels',
      image:
        'https://d33609liqwio9r.cloudfront.net/2026-02-15T13:58:17.909Z-super-soft-black-towels-generative-ai_819793-20.jpg',
      link: '/collections',
    },
  ];

  return (
    <section
      className="w-full py-24 px-8 md:px-16 lg:px-24 relative"
      style={{ backgroundColor: '#F6F3EF' }}
    >
      {/* Decorative floating SVG elements */}
      <div className="absolute top-20 left-10 opacity-20">
        <Image
          src="/leaf-ornament.svg"
          alt=""
          width={60}
          height={60}
          className="animate-float"
        />
      </div>
      <div className="absolute bottom-20 right-10 opacity-20">
        <Image
          src="/geometric-accent.svg"
          alt=""
          width={80}
          height={80}
          className="animate-rotate"
          style={{ animationDuration: '30s' }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <AnimateOnScroll animation="slideUp">
          <div className="text-center mb-16">
            <h2
              className="font-americana text-4xl md:text-5xl lg:text-6xl tracking-wider uppercase mb-6"
              style={{ color: '#8B5A2B' }}
            >
              Signature Pieces
            </h2>
            <p
              className="font-source text-lg md:text-xl leading-relaxed max-w-2xl mx-auto"
              style={{ color: '#1E1E1E' }}
            >
              Elevated designs crafted to complement modern living.
            </p>
          </div>
        </AnimateOnScroll>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, index) => (
            <AnimateOnScroll
              key={item.id}
              animation="scaleIn"
              delay={(index + 1) * 200}
            >
              <Link
                href={item.link}
                className="group relative overflow-hidden aspect-square block"
              >
                {/* Image Container */}
                <div className="relative w-full h-full overflow-hidden bg-gray-200">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Brown Overlay on Hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-50 transition-opacity duration-500"
                    style={{ backgroundColor: '#8B5A2B' }}
                  ></div>
                </div>

                {/* Title */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-[#C2A56B] z-10">
                  <h3 className="font-americana text-xl md:text-2xl uppercase tracking-wide">
                    {item.title}
                  </h3>
                </div>
              </Link>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
