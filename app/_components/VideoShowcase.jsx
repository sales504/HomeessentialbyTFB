'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function VideoShowcase({
  imageSrc,
  videoSrc,
  altText = 'Showcase',
}) {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    setIsPlaying(true);
  };

  return (
    <div className="relative flex before:absolute before:bottom-0 before:left-1 sm:before:left-2 md:before:left-3 before:h-32 sm:before:h-40 md:before:h-52 lg:before:h-64 before:w-2 sm:before:w-2.5 md:before:w-3 before:bg-[#8B5A2B] after:absolute after:bottom-0 after:right-2 sm:after:right-4 md:after:right-6 lg:after:right-8 after:h-32 sm:after:h-40 md:after:h-52 lg:after:h-64 after:-top-2 sm:after:-top-3 md:after:-top-5 lg:after:-top-7.5 after:w-2 sm:after:w-2.5 md:after:w-3 after:-rotate-6 after:bg-[#8B5A2B]">
      <div className="relative m-auto w-4/5 aspect-video rounded-lg overflow-hidden shadow-xl">
        {!isPlaying ? (
          <>
            <Image src={imageSrc} alt={altText} fill className="object-cover" />
            <button
              onClick={handlePlay}
              className="absolute bottom-1/2 right-1/2 z-10 translate-x-1/2 translate-y-1/2 rounded-full bg-white p-4 sm:p-6 shadow-2xl hover:scale-110 transition-transform duration-300"
              style={{ boxShadow: '0 25px 50px -12px rgba(139, 90, 43, 0.5)' }}
              aria-label="Play video"
            >
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 ml-1"
                fill="#8B5A2B"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </>
        ) : (
          <video
            src={videoSrc}
            controls
            autoPlay
            loop
            playsInline
            className="w-full h-full object-contain"
          >
            Your browser does not support the video tag.
          </video>
        )}
      </div>
    </div>
  );
}
