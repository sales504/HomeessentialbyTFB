import React from 'react';

const Process = () => {
  return (
    <section
      className="w-full py-6 sm:py-10 md:py-12 lg:py-14 px-4 sm:px-6 md:px-8 lg:px-16"
      style={{ backgroundColor: '#E8E2D9' }}
    >
      <div className="max-w-6xl mx-auto">
        <h2
          className="font-americana text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-wide text-center mb-4 sm:mb-6"
          style={{ color: '#8B5A2B' }}
        >
          Our Process
        </h2>
        <div className="w-20 h-1 bg-[#8B5A2B] mx-auto mb-8 sm:mb-12 md:mb-16"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
          {[
            {
              step: '01',
              title: 'Explore Collection',
              description:
                'Browse our curated range of elegant home decor pieces and find what suits your space.',
            },
            {
              step: '02',
              title: 'Send Your Inquiry',
              description:
                'Reach out through our Contact Form or WhatsApp to check availability and pricing.',
            },
            {
              step: '03',
              title: 'Order Confirmation & Delivery',
              description:
                'Once confirmed, we carefully pack and deliver your selected decor items to your doorstep.',
            },
          ].map((item, index) => (
            <div key={index} className="text-center">
              <div
                className="font-americana text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-3 sm:mb-4 opacity-30"
                style={{ color: '#8B5A2B' }}
              >
                {item.step}
              </div>
              <h3
                className="font-americana text-xl sm:text-2xl md:text-3xl mb-2 sm:mb-3"
                style={{ color: '#8B5A2B' }}
              >
                {item.title}
              </h3>
              <p
                className="font-[SourceSansPro] text-sm sm:text-base md:text-lg leading-relaxed"
                style={{ color: '#1E1E1E' }}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
