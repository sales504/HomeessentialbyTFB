'use client';

import { useState } from 'react';
import {
  FaQuoteLeft,
  FaStar,
  FaChevronLeft,
  FaChevronRight,
} from 'react-icons/fa';

export default function Testimonial() {
  const testimonials = [
    {
      id: 1,
      name: 'Mr. Yogendra Singh',
      role: 'Interior Designer',
      rating: 5,
      text: 'The quality of TFB products is exceptional. Every piece we ordered exceeded our expectations. The attention to detail and craftsmanship is evident in every stitch. Our clients absolutely love the transformations!',
    },
    {
      id: 2,
      name: 'Mr. Vijay Kumar',
      role: 'Homeowner',
      rating: 5,
      text: 'TFB transformed our bedroom completely. The luxury bedsheets are incredibly soft and the cushions add the perfect touch of elegance. Worth every penny! The customer service was outstanding too.',
    },
    {
      id: 3,
      name: 'Mr. Rahul Verma',
      role: 'Boutique Hotel Owner',
      rating: 5,
      text: 'We furnished our entire boutique hotel with TFB products. Our guests constantly compliment the quality and comfort. The investment has paid off tremendously in positive reviews and repeat bookings.',
    },
    {
      id: 4,
      name: 'Mrs. Anjali Mehta',
      role: 'Property Developer',
      rating: 5,
      text: 'As a developer, I need reliable suppliers who deliver on time and quality. TFB has been an excellent partner for all our luxury residential projects. Their products add tremendous value to our properties.',
    },
    {
      id: 5,
      name: 'Mr. Arjun Dutta',
      role: 'Home Stylist',
      rating: 5,
      text: 'TFB is my go-to source for premium home furnishings. Their collection is stunning and the quality is unmatched. My clients are always thrilled with the results. Highly recommend to anyone looking for luxury home textiles!',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1,
    );
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1,
    );
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section
      className="w-full mb-20 py-8 sm:py-10 md:py-12 px-4 sm:px-6 md:px-8"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h2
            className="font-americana text-xl sm:text-2xl md:text-3xl tracking-wide mb-3"
            style={{ color: '#8B5A2B' }}
          >
            What Our Clients Say
          </h2>
          <div className="w-16 h-1 bg-[#8B5A2B] mx-auto mb-3"></div>
          <p
            className="font-[SourceSansPro] text-sm sm:text-base leading-relaxed max-w-xl mx-auto"
            style={{ color: '#4A4A4A' }}
          >
            Discover why our clients love working with us
          </p>
        </div>

        {/* Single Testimonial Card */}
        <div className="relative">
          <div
            className="rounded-xl p-6 sm:p-8 shadow-lg"
            style={{ backgroundColor: '#F6F3EF' }}
          >
            {/* Quote Icon */}
            <div className="flex justify-center mb-4">
              <div
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shadow-md"
                style={{ backgroundColor: '#8B5A2B' }}
              >
                <FaQuoteLeft className="text-white text-lg sm:text-xl" />
              </div>
            </div>

            {/* Star Rating */}
            <div className="flex justify-center gap-1 mb-4">
              {[...Array(currentTestimonial.rating)].map((_, index) => (
                <FaStar
                  key={index}
                  className="text-base sm:text-lg"
                  style={{ color: '#FFB800' }}
                />
              ))}
            </div>

            {/* Testimonial Text */}
            <p
              className="font-[SourceSansPro] text-base sm:text-lg leading-relaxed text-center mb-5"
              style={{ color: '#2C2C2C' }}
            >
              "{currentTestimonial.text}"
            </p>

            {/* Client Info */}
            <div className="text-center mb-5">
              <h3
                className="font-americana text-lg sm:text-xl mb-1"
                style={{ color: '#8B5A2B' }}
              >
                {currentTestimonial.name}
              </h3>
              <p
                className="font-[SourceSansPro] text-xs sm:text-sm uppercase tracking-wide"
                style={{ color: '#6D6D6D' }}
              >
                {currentTestimonial.role}
              </p>
            </div>

            {/* Navigation */}
            <div className="flex justify-center items-center gap-4 sm:gap-6">
              <button
                onClick={prevTestimonial}
                className="p-2.5 sm:p-3 rounded-lg transition-all duration-300 hover:opacity-80"
                style={{ backgroundColor: '#8B5A2B' }}
                aria-label="Previous testimonial"
              >
                <FaChevronLeft className="text-white text-base sm:text-lg" />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex ? 'w-8' : 'w-2'
                    }`}
                    style={{
                      backgroundColor:
                        index === currentIndex ? '#8B5A2B' : '#D1C4B5',
                    }}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="p-2.5 sm:p-3 rounded-lg transition-all duration-300 hover:opacity-80"
                style={{ backgroundColor: '#8B5A2B' }}
                aria-label="Next testimonial"
              >
                <FaChevronRight className="text-white text-base sm:text-lg" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
