import React from 'react';
import Image from 'next/image';

const Story = () => {
  return (
    <section className="relative overflow-hidden py-8 sm:py-12">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 border-2 border-[#8B5A2B] rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-48 h-48 border-2 border-[#8B5A2B] rotate-45"></div>
      </div>

      <div className="container mx-auto grid gap-12 lg:gap-16 2xl:grid-cols-2 items-center relative z-1">
        {/* Image Section with Decorative Frame */}
        <div className="relative order-2 2xl:order-1">
          <div className="relative h-[350px] sm:h-[450px] lg:h-[550px] 2xl:h-[600px]">
            {/* Decorative Frame */}
            <div className="absolute -top-4 -left-4 w-full h-full border-4 border-[#8B5A2B] opacity-20 rounded-lg"></div>
            <div className="absolute -bottom-4 -right-4 w-full h-full border-4 border-[#C2A56B] opacity-20 rounded-lg"></div>

            {/* Main Image */}
            <div className="relative w-full h-full rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="https://d33609liqwio9r.cloudfront.net/2026-02-19T15:44:17.839Z-WhatsApp%20Image%202026-02-17%20at%2016.06.00%20(1).jpeg"
                alt="Our craftsmanship"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />

              {/* Overlay Accent */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#8B5A2B]/20 via-transparent to-transparent"></div>
            </div>

            {/* Decorative Corner Elements */}
            <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-[#8B5A2B] -translate-x-2 -translate-y-2"></div>
            <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-[#8B5A2B] translate-x-2 translate-y-2"></div>
          </div>
        </div>

        {/* Content Section */}
        <div className="order-1 2xl:order-2 text-center 2xl:text-left space-y-4 sm:space-y-6">
          <h2
            className="font-americana text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-wide leading-tight"
            style={{ color: '#8B5A2B' }}
          >
            About Us
          </h2>
          <div className="w-20 h-1 bg-[#8B5A2B] mx-auto 2xl:mx-0"></div>

          <div
            className="font-[SourceSansPro] text-base sm:text-lg md:text-xl leading-relaxed space-y-4 sm:space-y-5"
            style={{ color: '#1E1E1E' }}
          >
            <p className="opacity-90">
              The Furnishing Boutique by Parul is a modern home decor brand
              based in Panipat, dedicated to bringing finely curated essentials
              that add comfort, elegance, and warmth to everyday living.
              Inspired by modern aesthetics and timeless design, our collections
              are created to elevate homes with effortless style.
            </p>
            <p className="opacity-90">
              We offer a thoughtfully selected range of bedspreads, towels,
              rugs, table linens, and home accents that blend beauty with
              functionality. Each piece reflects soft textures, refined details,
              and neutral tones designed to complement contemporary interiors.
            </p>
            <p className="opacity-90">
              Our vision is to make luxury inspired home styling accessible
              across India. We believe that small details can transform a space,
              turning simple corners into cosy, stylish environments that feel
              personal and inviting. With a focus on quality, modern elegance,
              and thoughtful curation, Home Essentials by TFB brings a subtle
              touch of luxury into everything we create.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Story;
