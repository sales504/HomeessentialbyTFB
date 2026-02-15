'use client';

import { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="w-full" style={{ backgroundColor: '#F6F3EF' }}>
      {/* Hero Section */}
      <section className="relative w-full h-[30vh] sm:h-[40vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://d33609liqwio9r.cloudfront.net/2026-02-15T13:44:34.848Z-top-view-dining-tables-without-food.jpg")',
          }}
        ></div>
        <div
          className="absolute inset-0"
          style={{ backgroundColor: 'rgba(139, 90, 43, 0.7)' }}
        ></div>
        <div className="relative z-10 flex items-center justify-center h-full px-4 sm:px-6 md:px-8">
          <h1 className="font-americana text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-wider uppercase text-white text-center">
            Get In Touch
          </h1>
        </div>
      </section>

      {/* Contact Info & Form Section */}
      <section className="w-full py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
            {/* Contact Information */}
            <div className="space-y-6 sm:space-y-8">
              <h2
                className="font-americana text-2xl sm:text-3xl md:text-4xl tracking-wide mb-6 sm:mb-8"
                style={{ color: '#8B5A2B' }}
              >
                Contact Information
              </h2>

              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-start gap-4">
                  <FaMapMarkerAlt
                    className="w-5 h-5 sm:w-6 sm:h-6 mt-1 flex-shrink-0"
                    style={{ color: '#8B5A2B' }}
                  />
                  <div>
                    <h3
                      className="font-americana text-lg sm:text-xl mb-2"
                      style={{ color: '#8B5A2B' }}
                    >
                      Address
                    </h3>
                    <p
                      className="font-[SourceSansPro] text-sm sm:text-base leading-relaxed"
                      style={{ color: '#1E1E1E' }}
                    >
                      Panipat, Haryana
                      <br />
                      India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <FaPhone
                    className="w-5 h-5 sm:w-6 sm:h-6 mt-1 flex-shrink-0"
                    style={{ color: '#8B5A2B' }}
                  />
                  <div>
                    <h3
                      className="font-americana text-lg sm:text-xl mb-2"
                      style={{ color: '#8B5A2B' }}
                    >
                      Phone
                    </h3>
                    <p
                      className="font-[SourceSansPro] text-sm sm:text-base"
                      style={{ color: '#1E1E1E' }}
                    >
                      +91 XXX XXX XXXX
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <FaEnvelope
                    className="w-5 h-5 sm:w-6 sm:h-6 mt-1 flex-shrink-0"
                    style={{ color: '#8B5A2B' }}
                  />
                  <div>
                    <h3
                      className="font-americana text-lg sm:text-xl mb-2"
                      style={{ color: '#8B5A2B' }}
                    >
                      Email
                    </h3>
                    <p
                      className="font-[SourceSansPro] text-sm sm:text-base"
                      style={{ color: '#1E1E1E' }}
                    >
                      info@thefurnishingboutique.com
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 sm:pt-6">
                <h3
                  className="font-americana text-lg sm:text-xl mb-3 sm:mb-4"
                  style={{ color: '#8B5A2B' }}
                >
                  Business Hours
                </h3>
                <p
                  className="font-[SourceSansPro] text-sm sm:text-base leading-relaxed"
                  style={{ color: '#1E1E1E' }}
                >
                  Monday - Saturday: 9:00 AM - 6:00 PM
                  <br />
                  Sunday: Closed
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div
              className="p-6 sm:p-8 md:p-10 rounded-lg shadow-lg"
              style={{ backgroundColor: '#E8E2D9' }}
            >
              <h2
                className="font-americana text-2xl sm:text-3xl md:text-4xl tracking-wide mb-6 sm:mb-8"
                style={{ color: '#8B5A2B' }}
              >
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-[SourceSansPro] text-sm sm:text-base mb-2"
                    style={{ color: '#1E1E1E' }}
                  >
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 sm:py-3 rounded border border-[#8B5A2B] focus:outline-none focus:ring-2 focus:ring-[#8B5A2B] text-sm sm:text-base"
                    style={{ backgroundColor: '#F6F3EF', color: '#1E1E1E' }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block font-[SourceSansPro] text-sm sm:text-base mb-2"
                    style={{ color: '#1E1E1E' }}
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 sm:py-3 rounded border border-[#8B5A2B] focus:outline-none focus:ring-2 focus:ring-[#8B5A2B] text-sm sm:text-base"
                    style={{ backgroundColor: '#F6F3EF', color: '#1E1E1E' }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block font-[SourceSansPro] text-sm sm:text-base mb-2"
                    style={{ color: '#1E1E1E' }}
                  >
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 sm:py-3 rounded border border-[#8B5A2B] focus:outline-none focus:ring-2 focus:ring-[#8B5A2B] text-sm sm:text-base"
                    style={{ backgroundColor: '#F6F3EF', color: '#1E1E1E' }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-[SourceSansPro] text-sm sm:text-base mb-2"
                    style={{ color: '#1E1E1E' }}
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-2 sm:py-3 rounded border border-[#8B5A2B] focus:outline-none focus:ring-2 focus:ring-[#8B5A2B] resize-none text-sm sm:text-base"
                    style={{ backgroundColor: '#F6F3EF', color: '#1E1E1E' }}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 sm:px-12 py-3 sm:py-4 font-americana uppercase text-sm sm:text-base tracking-wider transition-all duration-300 hover:opacity-80"
                  style={{
                    backgroundColor: '#8B5A2B',
                    color: '#F6F3EF',
                  }}
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
