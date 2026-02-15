'use client';

import PrimaryButton from './PrimaryButton';
import AnimateOnScroll from './AnimateOnScroll';

export default function Philosophy() {
  return (
    <section className="relative w-full h-[50vh] md:h-[55vh] overflow-hidden px-8 md:px-16 lg:px-24 py-14">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-right bg-no-repeat"
        style={{
          backgroundImage:
            'url("https://d33609liqwio9r.cloudfront.net/2026-02-15T13:46:19.107Z-elegant-modern-room-with-cozy-sofa-design-generated-by-ai.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'right',
        }}
      ></div>

      {/* Gradient Overlay - Solid brown on left, transparent on right */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to right, rgba(139, 90, 43, 1) 0%, rgba(139, 90, 43, 0.8) 40%, rgba(139, 90, 43, 0) 100%)',
        }}
      ></div>

      {/* Content */}
      <div className="relative z-10 flex items-center h-full">
        <div className="text-left text-white max-w-2xl space-y-8">
          <AnimateOnScroll animation="slideInLeft">
            <h2 className="font-americana text-4xl md:text-5xl lg:text-6xl tracking-wider leading-tight">
              Where design meets intention.
            </h2>
          </AnimateOnScroll>
          <AnimateOnScroll animation="slideInLeft" delay={200}>
            <p className="font-source text-xl md:text-2xl font-light leading-relaxed">
              We prioritize quality, sustainability, and enduring elegance.
            </p>
          </AnimateOnScroll>
          <AnimateOnScroll animation="fadeIn" delay={400}>
            <div className="pt-4">
              <PrimaryButton to="/Contact" borderColor="cream">
                Get In Touch
              </PrimaryButton>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
