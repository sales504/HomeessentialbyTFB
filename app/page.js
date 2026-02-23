import Image from 'next/image';
import Intro from './_components/Intro';
import HeroButton from './_components/HeroButton';
import Share from './_components/Share';
import FeaturedCollection from './_components/FeaturedCollection';
import PrimaryButton from './_components/PrimaryButton';
import Philosophy from './_components/Philosophy';
import Testimonial from './_components/Testimonial';
import ImageSlider from './_components/ImageSlider';

export default function Home() {
  return (
    <>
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
