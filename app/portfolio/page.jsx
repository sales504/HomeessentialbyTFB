import Image from 'next/image';
import Link from 'next/link';

export default function Portfolio() {
  const collections = [
    {
      id: 1,
      title: 'Luxury Bedsheets',
      description: 'Premium quality bedding for ultimate comfort',
      image:
        'https://d33609liqwio9r.cloudfront.net/2026-02-15T14:04:28.841Z-bedsheet.jpg',
    },
    {
      id: 2,
      title: 'Premium Cushions',
      description: 'Elegant cushions to elevate your interiors',
      image:
        'https://d33609liqwio9r.cloudfront.net/2026-02-15T13:46:19.107Z-elegant-modern-room-with-cozy-sofa-design-generated-by-ai.jpg',
    },
    {
      id: 3,
      title: 'Table Runners',
      description: 'Sophisticated table decor for every occasion',
      image:
        'https://d33609liqwio9r.cloudfront.net/2026-02-15T13:44:34.848Z-top-view-dining-tables-without-food.jpg',
    },
    {
      id: 4,
      title: 'Soft Towels',
      description: 'Plush towels for spa-like luxury at home',
      image:
        'https://d33609liqwio9r.cloudfront.net/2026-02-15T13:58:17.909Z-super-soft-black-towels-generative-ai_819793-20.jpg',
    },
    {
      id: 5,
      title: 'Decorative Rugs',
      description: 'Handcrafted rugs that define your space',
      image:
        'https://d33609liqwio9r.cloudfront.net/2026-02-15T14:04:28.841Z-bedsheet.jpg',
    },
    {
      id: 6,
      title: 'Curtains & Drapes',
      description: 'Window treatments that frame your view perfectly',
      image:
        'https://d33609liqwio9r.cloudfront.net/2026-02-15T13:46:19.107Z-elegant-modern-room-with-cozy-sofa-design-generated-by-ai.jpg',
    },
  ];

  return (
    <div className="w-full" style={{ backgroundColor: '#F6F3EF' }}>
      {/* Hero Section */}
      <section className="relative w-full h-[40vh] sm:h-[50vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://d33609liqwio9r.cloudfront.net/2026-02-15T13:46:19.107Z-elegant-modern-room-with-cozy-sofa-design-generated-by-ai.jpg")',
          }}
        ></div>
        <div
          className="absolute inset-0"
          style={{ backgroundColor: 'rgba(139, 90, 43, 0.7)' }}
        ></div>
        <div className="relative z-10 flex items-center justify-center h-full px-4 sm:px-6 md:px-8">
          <div className="text-center space-y-3 sm:space-y-4">
            <h1 className="font-americana text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-wider uppercase text-white">
              Our Collection
            </h1>
            <p className="font-[SourceSansPro] text-base sm:text-lg md:text-xl lg:text-2xl text-white/90">
              Discover pieces that transform your space
            </p>
          </div>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="w-full py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <h2
              className="font-americana text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-wide mb-4 sm:mb-6"
              style={{ color: '#8B5A2B' }}
            >
              Featured Collections
            </h2>
            <p
              className="font-[SourceSansPro] text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl mx-auto"
              style={{ color: '#1E1E1E' }}
            >
              Each piece in our collection is carefully selected to bring
              warmth, elegance, and functionality to your home.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
            {collections.map((item) => (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-lg shadow-lg transition-transform duration-300 hover:scale-[1.02]"
              >
                {/* Image */}
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-70 transition-opacity duration-500"
                    style={{ backgroundColor: '#8B5A2B' }}
                  ></div>
                </div>

                {/* Content */}
                <div
                  className="p-4 sm:p-6"
                  style={{ backgroundColor: '#E8E2D9' }}
                >
                  <h3
                    className="font-americana text-lg sm:text-xl md:text-2xl mb-2 sm:mb-3"
                    style={{ color: '#8B5A2B' }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="font-[SourceSansPro] text-sm sm:text-base leading-relaxed"
                    style={{ color: '#1E1E1E' }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
            <Link
              href="/contact"
              className="inline-block px-8 sm:px-12 py-3 sm:py-4 font-americana uppercase text-sm sm:text-base tracking-wider transition-all duration-300 hover:opacity-80"
              style={{
                backgroundColor: '#8B5A2B',
                color: '#F6F3EF',
              }}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
