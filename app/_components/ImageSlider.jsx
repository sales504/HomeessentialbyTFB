'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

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
    </div>
  );
}
