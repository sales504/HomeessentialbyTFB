'use client';

import PrimaryButton from './PrimaryButton';
import AnimateOnScroll from './AnimateOnScroll';

export default function Philosophy() {
  return (
    <section className="relative w-full min-h-[60vh] sm:min-h-[55vh] md:h-[50vh] lg:h-[55vh] overflow-hidden px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 py-12 sm:py-14 md:py-16 lg:py-14">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center md:bg-right bg-no-repeat"
        style={{
          backgroundImage:
            'url("https://d33609liqwio9r.cloudfront.net/2026-02-15T13:46:19.107Z-elegant-modern-room-with-cozy-sofa-design-generated-by-ai.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      ></div>

      {/* Gradient Overlay - Solid brown on left, transparent on right */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to right, rgba(139, 90, 43, 0.95) 0%, rgba(139, 90, 43, 0.85) 50%, rgba(139, 90, 43, 0.3) 100%)',
        }}
      ></div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center md:justify-start h-full">
        <div className="text-center md:text-left text-white max-w-2xl space-y-5 sm:space-y-6 md:space-y-7 lg:space-y-8 px-2 sm:px-0">
          <AnimateOnScroll animation="slideInLeft">
            <h2 className="font-americana text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl tracking-wider leading-tight">
              Where design meets intention.
            </h2>
          </AnimateOnScroll>
          <AnimateOnScroll animation="slideInLeft" delay={200}>
            <p className="font-source text-base sm:text-lg md:text-xl lg:text-2xl font-light leading-relaxed">
              We prioritize quality, sustainability, and enduring elegance.
            </p>
          </AnimateOnScroll>
          <AnimateOnScroll animation="fadeIn" delay={400}>
            <div className="pt-3 sm:pt-4 md:pt-5">
              <PrimaryButton to="/contact" borderColor="cream">
                Get In Touch
              </PrimaryButton>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
