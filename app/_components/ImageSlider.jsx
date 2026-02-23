'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
// import HeroButton from './HeroButton';
import PrimaryButton from './PrimaryButton';
import Share from './Share';
import Link from 'next/link';

export default function ImageSlider({ images = [], interval = 5000 }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Default images if none provided
  const defaultImages = [
    'https://d33609liqwio9r.cloudfront.net/2026-02-22T18:03:22.674Z-c1.png',
    'https://d33609liqwio9r.cloudfront.net/2026-02-22T18:03:57.710Z-c2.png',
    'https://d33609liqwio9r.cloudfront.net/2026-02-22T18:05:25.319Z-c3.png',
    'https://d33609liqwio9r.cloudfront.net/2026-02-22T18:06:02.631Z-c4.png',
    'https://d33609liqwio9r.cloudfront.net/2026-02-22T18:07:52.640Z-c5.png',
    'https://d33609liqwio9r.cloudfront.net/2026-02-22T18:08:23.140Z-c6.png',
  ];

  // Content for each slide
  const slideContent = [
    {
      subtitle: 'Finely curated essentials for your home',
      description: 'Modern elegance in every detail',
      subdescription: 'A touch of luxury in everything we create',
      button: 'Explore Collection',
    },
    {
      subtitle: 'Finely curated essentials for your home',
      description: 'Modern elegance in every detail',
      subdescription: 'A touch of luxury in everything we create',
      button: 'Explore Collection',
    },
    {
      subtitle: 'Finely curated essentials for your home',
      description: 'Modern elegance in every detail',
      subdescription: 'A touch of luxury in everything we create',
      button: 'Explore Collection',
    },
    {
      subtitle: 'Finely curated essentials for your home',
      description: 'Modern elegance in every detail',
      subdescription: 'A touch of luxury in everything we create',
      button: 'Explore Collection',
    },
    {
      subtitle: 'Finely curated essentials for your home',
      description: 'Modern elegance in every detail',
      subdescription: 'A touch of luxury in everything we create',
      button: 'Explore Collection',
    },
    {
      subtitle: 'Finely curated essentials for your home',
      description: 'Modern elegance in every detail',
      subdescription: 'A touch of luxury in everything we create',
      button: 'Explore Collection',
    },
  ];

  const slideImages = images.length > 0 ? images : defaultImages;

  // Automatic slide transition
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slideImages.length);
    }, interval);

    return () => clearInterval(timer);
  }, [interval, slideImages.length]);

  return (
    <div className="relative w-full h-full">
      {/* Image Container */}
      <div className="relative w-full h-full overflow-hidden">
        {slideImages.map((image, index) => (
          <div
            key={index}
            className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ${
              index === currentIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Image
              src={image}
              alt={`Slide ${index + 1}`}
              fill
              priority={index === 0}
              className="object-cover"
              quality={90}
            />
          </div>
        ))}
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex items-center justify-center z-20">
        {slideContent.map((content, index) => (
          <div
            key={index}
            className={`absolute inset-0 flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 transition-opacity duration-1000 ${
              index === currentIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Content Background Fade */}
            <div className="absolute inset-0 bg-black/30"></div>

            {/* Text Content */}
            <div className="relative z-10 text-center max-w-2xl">
              <h2 className="font-americana text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl tracking-wider text-white mb-8 sm:mb-14 md:mb-20">
                {content.subtitle}
              </h2>
              {content.description && (
                <p className="playfair italic font-light text-base sm:text-xl md:text-2xl text-white/90 mb-8 sm:mb-16">
                  {content.description}
                </p>
              )}

              <div className="w-16 h-px bg-white/60 mx-auto mb-6" />
              <p className="cormorant font-light md:text-xl sm:text-lg text-md tracking-widest opacity-85 mb-10 text-white/90">
                {content.subdescription}
              </p>

              {/* Button */}
              <PrimaryButton>
                <Link href="/collections">{content.button}</Link>
              </PrimaryButton>
            </div>
          </div>
        ))}
      </div>

      {/* Share Component */}
      <Share />
    </div>
  );
}
