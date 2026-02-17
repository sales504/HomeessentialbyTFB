import PrimaryButton from '../_components/PrimaryButton';
import Value from './_components/Value';
import Story from './_components/Story';
import VideoShowcase from '../_components/VideoShowcase';
import Testimonial from './_components/Testimonial';

export default function About() {
  return (
    <div className="w-full" style={{ backgroundColor: '#F6F3EF' }}>
      {/* Hero Section */}
      <section className="relative w-full h-[20vh] sm:h-[30vh] md:h-[40vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://d33609liqwio9r.cloudfront.net/2026-02-15T13:46:19.107Z-elegant-modern-room-with-cozy-sofa-design-generated-by-ai.jpg")',
          }}
        ></div>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to right, rgba(139, 90, 43, 0.95) 0%, rgba(139, 90, 43, 0.85) 50%, rgba(139, 90, 43, 0.3) 100%)',
          }}
        ></div>
        <div className="relative z-10 flex items-center justify-center h-full px-4 sm:px-6 md:px-8">
          <h1 className="font-americana text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-wider uppercase text-white text-center">
            About TFB
          </h1>
        </div>
      </section>

      {/* Story Section */}
      <section className="w-full py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <Story />
        </div>
      </section>

      {/* Video Showcase Section */}
      <section className="w-full py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <h2
              className="font-americana text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-wide mb-4"
              style={{ color: '#8B5A2B' }}
            >
              Craftsmanship in Motion
            </h2>
            <div className="w-20 h-1 bg-[#8B5A2B] mx-auto"></div>
          </div>
          <VideoShowcase
            imageSrc="https://d33609liqwio9r.cloudfront.net/2026-02-15T13:46:19.107Z-elegant-modern-room-with-cozy-sofa-design-generated-by-ai.jpg"
            videoSrc="/225358_medium.mp4"
            altText="TFB Craftsmanship Showcase"
          />
        </div>
      </section>

      {/* Values Section */}
      <Value />

      {/* Testimonials Section */}
      <Testimonial />

      {/* CTA Section */}
      <section className="w-full py-8 sm:py-10 md:py-12 lg:py-16 px-4 sm:px-6 md:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-6 sm:space-y-8">
          <h2
            className="font-americana text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-wide"
            style={{ color: '#8B5A2B' }}
          >
            Ready to Transform Your Space?
          </h2>
          <div className="w-20 h-1 bg-[#8B5A2B] mx-auto"></div>
          <p
            className="font-[SourceSansPro] text-base sm:text-lg md:text-xl leading-relaxed"
            style={{ color: '#1E1E1E' }}
          >
            Explore our collection and discover pieces that speak to your style.
          </p>
          <div className="pt-1 sm:pt-3">
            <PrimaryButton to="/collections">View Collection</PrimaryButton>
          </div>
        </div>
      </section>
    </div>
  );
}
