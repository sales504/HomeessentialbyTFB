'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaShoppingCart, FaHeart } from 'react-icons/fa';
import { supabase } from '../../../_Services/SupabaseClient';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      setProducts(data || []);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full" style={{ backgroundColor: '#F6F3EF' }}>
      {/* Hero Section */}
      <section className="relative w-full h-[30vh] sm:h-[35vh] md:h-[45vh] overflow-hidden">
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
          <div className="text-center space-y-3 sm:space-y-4">
            <h1 className="font-americana text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-wider uppercase text-white">
              Our Products
            </h1>
            <p className="font-[SourceSansPro] text-base sm:text-lg md:text-xl lg:text-2xl text-white/90">
              Discover premium home furnishings crafted with care
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid Section */}
      <section className="w-full py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <h2
              className="font-americana text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-wide mb-4"
              style={{ color: '#8B5A2B' }}
            >
              Premium Products
            </h2>
            <div className="w-20 h-1 bg-[#8B5A2B] mx-auto mb-4 sm:mb-6"></div>
            <p
              className="font-[SourceSansPro] text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl mx-auto"
              style={{ color: '#1E1E1E' }}
            >
              Each product is carefully selected to bring warmth, elegance, and
              functionality to your home.
            </p>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8B5A2B]"></div>
            </div>
          )}

          {/* Products Grid */}
          {!loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
              {products.length === 0 ? (
                <div className="col-span-full text-center py-12">
                  <p className="font-[SourceSansPro] text-gray-500 text-lg">
                    No products available yet.
                  </p>
                </div>
              ) : (
                products.map((product) => (
                  <div
                    key={product.id}
                    className="group relative overflow-hidden rounded-lg shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-[1.02]"
                    style={{ backgroundColor: '#FFFFFF' }}
                  >
                    {/* Image Container */}
                    <div className="relative aspect-square overflow-hidden">
                      {product.media_type === 'image' ? (
                        <img
                          src={product.media_url}
                          alt={product.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <video
                          src={product.media_url}
                          autoPlay
                          muted
                          loop
                          playsInline
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      )}
                      {/* Hover Overlay */}
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-40 transition-opacity duration-500"
                        style={{ backgroundColor: '#8B5A2B' }}
                      ></div>

                      {/* Action Buttons */}
                      <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button
                          className="p-2 sm:p-3 rounded-full shadow-lg transition-transform hover:scale-110"
                          style={{ backgroundColor: '#FFFFFF' }}
                          aria-label="Add to wishlist"
                        >
                          <FaHeart
                            className="text-base sm:text-lg"
                            style={{ color: '#8B5A2B' }}
                          />
                        </button>
                        <button
                          className="p-2 sm:p-3 rounded-full shadow-lg transition-transform hover:scale-110"
                          style={{ backgroundColor: '#8B5A2B' }}
                          aria-label="Add to cart"
                        >
                          <FaShoppingCart className="text-white text-base sm:text-lg" />
                        </button>
                      </div>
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

                      {/* Category Badge */}
                      {product.category && (
                        <div className="mb-3">
                          <span
                            className="inline-block px-3 py-1 rounded-full text-xs sm:text-sm font-[SourceSansPro] font-medium"
                            style={{
                              backgroundColor: '#8B5A2B',
                              color: '#F6F3EF',
                            }}
                          >
                            {product.category}
                          </span>
                        </div>
                      )}

                      {/* Description */}
                      <p
                        className="font-[SourceSansPro] text-sm sm:text-base leading-relaxed mb-3 sm:mb-4"
                        style={{ color: '#1E1E1E' }}
                      >
                        {product.description}
                      </p>

                      {/* Button */}
                      <div className="flex justify-center mt-2">
                        <Link
                          href={`/products/${product.id}`}
                          className="px-4 py-2 sm:px-6 sm:py-2.5 text-white text-xs sm:text-sm font-[SourceSansPro] font-semibold uppercase tracking-wider rounded transition-all duration-300 hover:opacity-90"
                          style={{ backgroundColor: '#8B5A2B' }}
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </section>

      {/* Call to Action Section */}
      <section
        className="w-full py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8"
        style={{ backgroundColor: '#E8E2D9' }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h3
            className="font-americana text-2xl sm:text-3xl md:text-4xl tracking-wide mb-4 sm:mb-6"
            style={{ color: '#8B5A2B' }}
          >
            Need Help Choosing?
          </h3>
          <p
            className="font-[SourceSansPro] text-base sm:text-lg md:text-xl leading-relaxed mb-6 sm:mb-8"
            style={{ color: '#1E1E1E' }}
          >
            Our team of experts is here to help you find the perfect pieces for
            your home. Get in touch with us today!
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3 sm:px-10 sm:py-4 text-white text-sm sm:text-base font-[SourceSansPro] font-semibold uppercase tracking-wider rounded-lg transition-all duration-300 hover:opacity-90 hover:scale-105"
            style={{ backgroundColor: '#8B5A2B' }}
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
