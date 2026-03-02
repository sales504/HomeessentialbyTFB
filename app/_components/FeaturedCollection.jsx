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
        'https://d33609liqwio9r.cloudfront.net/2026-02-19T15:22:35.936Z-WhatsApp%20Image%202026-02-17%20at%2016.06.08%20(2).jpeg',
      link: '/collections',
    },
    {
      id: 2,
      title: 'Premium Cushions',
      image:
        'https://d33609liqwio9r.cloudfront.net/2026-02-19T15:24:01.114Z-WhatsApp%20Image%202026-02-17%20at%2016.06.01%20(1).jpeg',
      link: '/collections',
    },
    {
      id: 3,
      title: 'Elegant Table linens',
      image:
        'https://d33609liqwio9r.cloudfront.net/2026-02-19T15:25:21.868Z-WhatsApp%20Image%202026-02-17%20at%2016.05.59%20(1).jpeg',
      link: '/collections',
    },
    {
      id: 4,
      title: 'Soft Towels',
      image:
        'https://d33609liqwio9r.cloudfront.net/2026-02-19T15:26:39.331Z-WhatsApp%20Image%202026-02-17%20at%2016.05.57.jpeg',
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-10">
          {items.map((item, index) => (
            <AnimateOnScroll
              key={item.id}
              animation="scaleIn"
              delay={(index + 1) * 200}
            >
              <Link
                href={item.link}
                className="group relative overflow-hidden rounded-lg shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] block"
              >
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Brown Overlay on Hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-70 transition-opacity duration-500"
                    style={{ backgroundColor: '#8B5A2B' }}
                  ></div>
                </div>

                {/* Content */}
                <div
                  className="p-4 sm:p-6"
                  style={{ backgroundColor: '#E8E2D9' }}
                >
                  <h3
                    className="font-americana text-lg sm:text-xl md:text-2xl"
                    style={{ color: '#8B5A2B' }}
                  >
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
