import Image from 'next/image';
import Intro from './_components/Intro';
import HeroButton from './_components/HeroButton';
import Share from './_components/Share';
import FeaturedCollection from './_components/FeaturedCollection';
import PrimaryButton from './_components/PrimaryButton';
import Philosophy from './_components/Philosophy';
import Testimonial from './_components/Testimonial';

export default function Home() {
  return (
    <>
      {/* Hero Section with Video */}
      <div className="relative w-full h-[calc(100vh-75px)] overflow-hidden">
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
        >
          <source src="/hero.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Elegant Overlay */}
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-b from-black/40 via-black/30 to-black/50"></div>

        {/* Social Media Share Links */}
        <Share />

        {/* Floating decorative SVG elements */}
        <div className="absolute top-1/4 left-10 md:left-20 opacity-30 z-20">
          <Image
            src="/leaf-ornament.svg"
            alt=""
            width={50}
            height={50}
            className="animate-float"
          />
        </div>
        <div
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
        </div>
        <div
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
        </div>

        {/* Content over video */}
        <div className="relative z-10 flex items-center justify-center h-full px-4 sm:px-6 md:px-8">
          <div className="text-center text-white max-w-5xl space-y-6 sm:space-y-8 md:space-y-10">
            {/* Main Heading */}
            <div className="space-y-3 sm:space-y-4 md:space-y-6">
              <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light tracking-wide leading-relaxed animate-slideUp">
                Finely curated essentials for your home
              </p>
              <p className="text-lg sm:text-xl md:text-2xl font-light tracking-wide italic opacity-90 animate-slideUp animate-delay-200">
                Modern elegance in every detail
              </p>
            </div>

            {/* Divider */}
            <div className="w-24 sm:w-32 h-px bg-white/60 mx-auto animate-scaleIn animate-delay-400"></div>

            {/* Description */}
            <p className="text-base sm:text-lg md:text-xl font-light tracking-wider opacity-95 leading-relaxed animate-slideUp animate-delay-600 px-4">
              A touch of luxury in everything we create
            </p>

            {/* CTA Button */}
            <div className="pt-4 sm:pt-6 animate-slideUp animate-delay-800">
              <PrimaryButton to="/collections">
                Explore Collection
              </PrimaryButton>
            </div>
          </div>
        </div>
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
