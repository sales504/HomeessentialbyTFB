import React from 'react';

const Value = () => {
  return (
    <div>
      <section
        className="w-full py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-16"
        style={{ backgroundColor: '#E8E2D9' }}
      >
        <div className="max-w-6xl mx-auto">
          <h2
            className="font-americana text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-wide text-center mb-4 sm:mb-6 md:mb-7"
            style={{ color: '#8B5A2B' }}
          >
            Our Values
          </h2>
          <div className="w-20 h-1 bg-[#8B5A2B] mx-auto mb-8 sm:mb-12"></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
            {[
              {
                title: 'Quality',
                description:
                  'We never compromise on the quality of materials and craftsmanship that goes into every product.',
              },
              {
                title: 'Sustainability',
                description:
                  'Committed to eco-friendly practices and sustainable sourcing for a better tomorrow.',
              },
              {
                title: 'Design',
                description:
                  'Timeless designs that complement contemporary interiors while adding warmth and character.',
              },
            ].map((value, index) => (
              <div
                key={index}
                className="p-6 sm:p-8 rounded-lg text-center"
                style={{ backgroundColor: '#F6F3EF' }}
              >
                <h3
                  className="font-americana text-xl sm:text-2xl md:text-3xl mb-3 sm:mb-4"
                  style={{ color: '#8B5A2B' }}
                >
                  {value.title}
                </h3>
                <p
                  className="font-[SourceSansPro] text-sm sm:text-base md:text-lg leading-relaxed"
                  style={{ color: '#1E1E1E' }}
                >
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Value;
