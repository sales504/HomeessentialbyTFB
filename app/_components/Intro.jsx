import AnimateOnScroll from './AnimateOnScroll';
import Image from 'next/image';

export default function Intro() {
  return (
    <section
      className="w-full pt-12 sm:pt-16 md:pt-20 lg:pt-28 pb-6 sm:pb-8 md:pb-10 px-4 sm:px-6 md:px-8 relative overflow-hidden"
      style={{ backgroundColor: '#F6F3EF' }}
    >
      {/* Background Mandala Pattern - Center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10">
        <Image
          src="/mandala-pattern.svg"
          alt=""
          width={300}
          height={300}
          className="animate-rotate"
          style={{ animationDuration: '60s' }}
        />
      </div>

      {/* Corner Ornaments */}
      <div className="absolute top-8 left-8 opacity-20">
        <Image
          src="/corner-ornament.svg"
          alt=""
          width={80}
          height={80}
          className="animate-fadeInScale"
        />
      </div>
      <div className="absolute top-8 right-8 opacity-20 rotate-90">
        <Image
          src="/corner-ornament.svg"
          alt=""
          width={80}
          height={80}
          className="animate-fadeInScale"
        />
      </div>
      <div className="absolute bottom-8 left-8 opacity-20 -rotate-90">
        <Image
          src="/corner-ornament.svg"
          alt=""
          width={80}
          height={80}
          className="animate-fadeInScale"
        />
      </div>
      <div className="absolute bottom-8 right-8 opacity-20 rotate-180">
        <Image
          src="/corner-ornament.svg"
          alt=""
          width={80}
          height={80}
          className="animate-fadeInScale"
        />
      </div>

      {/* Vertical Botanical Elements - Sides */}
      <div className="absolute left-4 top-1/4 opacity-15 hidden lg:block">
        <Image
          src="/vertical-botanical.svg"
          alt=""
          width={50}
          height={180}
          className="animate-float"
        />
      </div>
      <div className="absolute right-4 top-1/3 opacity-15 hidden lg:block">
        <Image
          src="/vertical-botanical.svg"
          alt=""
          width={50}
          height={180}
          className="animate-float"
          style={{ animationDelay: '1.5s' }}
        />
      </div>

      {/* Feather Accents - Floating */}
      <div className="absolute top-20 left-1/4 opacity-15 hidden md:block">
        <Image
          src="/feather-accent.svg"
          alt=""
          width={60}
          height={80}
          className="animate-float"
          style={{ animationDelay: '0.5s' }}
        />
      </div>
      <div className="absolute top-32 right-1/4 opacity-15 hidden md:block rotate-12">
        <Image
          src="/feather-accent.svg"
          alt=""
          width={60}
          height={80}
          className="animate-float"
          style={{ animationDelay: '2s' }}
        />
      </div>
      <div className="absolute bottom-24 left-1/3 opacity-15 hidden md:block -rotate-12">
        <Image
          src="/feather-accent.svg"
          alt=""
          width={50}
          height={70}
          className="animate-float"
          style={{ animationDelay: '1s' }}
        />
      </div>

      {/* Thread Wave Patterns - Top and Bottom */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 opacity-20">
        <Image
          src="/thread-wave.svg"
          alt=""
          width={180}
          height={60}
          className="animate-pulse"
        />
      </div>

      {/* Additional Leaf Ornaments */}
      <div className="absolute top-1/3 left-16 opacity-20 hidden xl:block">
        <Image
          src="/leaf-ornament.svg"
          alt=""
          width={50}
          height={50}
          className="animate-float"
          style={{ animationDelay: '2.5s' }}
        />
      </div>
      <div className="absolute bottom-1/3 right-16 opacity-20 hidden xl:block rotate-45">
        <Image
          src="/leaf-ornament.svg"
          alt=""
          width={50}
          height={50}
          className="animate-float"
          style={{ animationDelay: '3s' }}
        />
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Title */}
        <AnimateOnScroll animation="slideUp">
          <h2
            className="font-americana text-3xl md:text-4xl lg:text-5xl tracking-wide leading-tight mb-8"
            style={{ color: '#8B5A2B' }}
          >
            Home Essentials by TFB
          </h2>
        </AnimateOnScroll>

        {/* Ornamental Divider */}
        <AnimateOnScroll animation="fadeInScale" delay={200}></AnimateOnScroll>

        {/* Text */}
        <AnimateOnScroll animation="slideUp" delay={400}>
          <div
            className="font-[SourceSansPro] text-lg md:text-xl leading-relaxed space-y-4 relative"
            style={{ color: '#1E1E1E' }}
          >
            {/* Small decorative accents around text */}
            <div className="absolute -left-16 top-8 opacity-15 hidden xl:block">
              <Image
                src="/geometric-accent.svg"
                alt=""
                width={50}
                height={50}
                className="animate-pulse"
              />
            </div>
            <div className="absolute -right-16 bottom-8 opacity-15 hidden xl:block">
              <Image
                src="/geometric-accent.svg"
                alt=""
                width={50}
                height={50}
                className="animate-pulse"
                style={{ animationDelay: '0.5s' }}
              />
            </div>

            <p>
              At TFB, we believe every home deserves pieces that inspire comfort
              and joy, transforming ordinary spaces into extraordinary
              sanctuaries of style and serenity.
            </p>

            {/* Small divider between paragraphs */}
            <div className="flex justify-center py-2">
              <div className="flex gap-2">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: '#C2A56B' }}
                ></span>
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: '#8B5A2B' }}
                ></span>
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: '#C2A56B' }}
                ></span>
              </div>
            </div>

            <p>
              We offer a thoughtfully selected range of bedspreads, towels,
              rugs, table linens, and home accents that blend beauty with
              functionality. Each piece reflects soft textures, refined details,
              and neutral tones designed to complement contemporary interiors.
            </p>
          </div>
        </AnimateOnScroll>

        {/* Bottom decorative elements */}
        <div className="mt-12 flex justify-center gap-8 opacity-30">
          <Image
            src="/leaf-ornament.svg"
            alt=""
            width={40}
            height={40}
            className="animate-float"
          />
          <Image
            src="/geometric-accent.svg"
            alt=""
            width={40}
            height={40}
            className="animate-pulse"
          />
          <Image
            src="/leaf-ornament.svg"
            alt=""
            width={40}
            height={40}
            className="animate-float"
            style={{ animationDelay: '1s' }}
          />
        </div>
      </div>
    </section>
  );
}
