import React from 'react';
import Link from 'next/link';
import PrimaryButton from '../../_components/PrimaryButton';

const CTA = () => {
  return (
    <section
      className="w-full py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 text-center"
      style={{ backgroundColor: '#E8E2D9' }}
    >
      <div className="max-w-3xl mx-auto space-y-4 sm:space-y-6">
        <h2
          className="font-americana text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-wide"
          style={{ color: '#8B5A2B' }}
        >
          Can't Find What You're Looking For?
        </h2>
        <p
          className="font-[SourceSansPro] text-base sm:text-lg md:text-xl leading-relaxed"
          style={{ color: '#1E1E1E' }}
        >
          We offer custom solutions tailored to your specific needs. Get in
          touch with us today.
        </p>
        <div className="pt-2 sm:pt-4">
          <div className="pt-4 sm:pt-6 animate-slideUp animate-delay-800">
            <PrimaryButton to="/contact">Contact us</PrimaryButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
