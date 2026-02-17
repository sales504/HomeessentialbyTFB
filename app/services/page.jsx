import Image from 'next/image';
import Link from 'next/link';
import PrimaryButton from '../_components/PrimaryButton';
import { FaPlus } from 'react-icons/fa';
import Process from './_components/Process';

export default function Services() {
  const products = [
    {
      id: 1,
      title: 'Luxury Bedsheet Set',
      description:
        'Premium quality bedding with 800 thread count. Soft, durable, and available in elegant colors.',
      image:
        'https://d33609liqwio9r.cloudfront.net/2026-02-15T14:04:28.841Z-bedsheet.jpg',
    },
    {
      id: 2,
      title: 'Premium Cushion Collection',
      description:
        'Hand-crafted cushions with intricate embroidery. Perfect for adding a touch of elegance to any room.',
      image:
        'https://d33609liqwio9r.cloudfront.net/2026-02-15T13:46:19.107Z-elegant-modern-room-with-cozy-sofa-design-generated-by-ai.jpg',
    },
    {
      id: 3,
      title: 'Elegant Table Runner',
      description:
        'Sophisticated table runners that enhance your dining experience with timeless elegance.',
      image:
        'https://d33609liqwio9r.cloudfront.net/2026-02-15T13:44:34.848Z-top-view-dining-tables-without-food.jpg',
    },
    {
      id: 4,
      title: 'Soft Towel Set',
      description:
        'Ultra-soft and highly absorbent towels made from premium cotton for ultimate comfort.',
      image:
        'https://d33609liqwio9r.cloudfront.net/2026-02-15T13:58:17.909Z-super-soft-black-towels-generative-ai_819793-20.jpg',
    },
    {
      id: 5,
      title: 'Designer Bedding Bundle',
      description:
        'Complete bedding set with matching pillowcases and duvet cover in luxurious fabrics.',
      image:
        'https://d33609liqwio9r.cloudfront.net/2026-02-15T14:04:28.841Z-bedsheet.jpg',
    },
    {
      id: 6,
      title: 'Decorative Throw Pillows',
      description:
        'Stylish throw pillows with modern patterns to complement your interior design.',
      image:
        'https://d33609liqwio9r.cloudfront.net/2026-02-15T13:46:19.107Z-elegant-modern-room-with-cozy-sofa-design-generated-by-ai.jpg',
    },
    {
      id: 7,
      title: 'Linen Table Cloth',
      description:
        'Natural linen tablecloth that brings rustic charm and sophistication to your dining table.',
      image:
        'https://d33609liqwio9r.cloudfront.net/2026-02-15T13:44:34.848Z-top-view-dining-tables-without-food.jpg',
    },
    {
      id: 8,
      title: 'Spa Towel Collection',
      description:
        'Hotel-quality towels that transform your bathroom into a luxurious spa retreat.',
      image:
        'https://d33609liqwio9r.cloudfront.net/2026-02-15T13:58:17.909Z-super-soft-black-towels-generative-ai_819793-20.jpg',
    },
    {
      id: 9,
      title: 'Egyptian Cotton Sheets',
      description:
        'Finest Egyptian cotton sheets offering unparalleled softness and breathability.',
      image:
        'https://d33609liqwio9r.cloudfront.net/2026-02-15T14:04:28.841Z-bedsheet.jpg',
    },
  ];

  return (
    <div className="w-full" style={{ backgroundColor: '#F6F3EF' }}>
      <section className="relative w-full h-[30vh] sm:h-[40vh] overflow-hidden">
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
          <h1 className="font-americana text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-wider uppercase text-white text-center">
            Our Services
          </h1>
        </div>
      </section>
      {/* Products Grid Section */}
      <section className="w-full py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 md:mb-16 relative">
            <h2
              className="font-americana text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-wide mb-4"
              style={{ color: '#8B5A2B' }}
            >
              Premium Products
            </h2>
            <Link
              href="/admin/login"
              className="absolute top-0 right-0 flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full transition-all duration-300 hover:scale-110 group"
              style={{ backgroundColor: '#8B5A2B' }}
              title="Add new product"
            >
              <FaPlus className="text-white text-sm sm:text-base md:text-lg group-hover:rotate-90 transition-transform duration-300" />
            </Link>
            <div className="w-20 h-1 bg-[#8B5A2B] mx-auto mb-4 sm:mb-6"></div>
            <p
              className="font-[SourceSansPro] text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl mx-auto"
              style={{ color: '#1E1E1E' }}
            >
              Each product is carefully selected to bring warmth, elegance, and
              functionality to your home.
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
            {products.map((product) => (
              <div
                key={product.id}
                className="group relative overflow-hidden rounded-lg shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-[1.02]"
                style={{ backgroundColor: '#FFFFFF' }}
              >
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Hover Overlay */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-40 transition-opacity duration-500"
                    style={{ backgroundColor: '#8B5A2B' }}
                  ></div>
                </div>

                {/* Content */}
                <div
                  className="p-4 sm:p-6"
                  style={{ backgroundColor: '#E8E2D9' }}
                >
                  {/* Title */}
                  <h3
                    className="font-americana text-lg sm:text-xl md:text-2xl mb-2 sm:mb-3"
                    style={{ color: '#8B5A2B' }}
                  >
                    {product.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="font-[SourceSansPro] text-sm sm:text-base leading-relaxed"
                    style={{ color: '#1E1E1E' }}
                  >
                    {product.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <Process />
    </div>
  );
}
