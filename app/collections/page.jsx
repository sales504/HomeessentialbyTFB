'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FaPlus } from 'react-icons/fa';
import CTA from './_components/CTA';
import { supabase } from '../../_Services/SupabaseClient';

export default function Collections() {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('collections')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) {
          console.error(error);
        } else {
          // Clean invisible Unicode characters from titles
          const cleanedData = (data || []).map((item) => ({
            ...item,
            title:
              typeof item.title === 'string'
                ? item.title.replace(/[\u200B-\u200D\uFEFF\u2060]/g, '').trim()
                : item.title,
          }));
          setCollections(cleanedData);
        }
      } catch (error) {
        console.error('Error fetching collections:', error);
      } finally {
        setLoading(false);
      }
    };

    // Only fetch if supabase is defined
    if (supabase) fetchCollections();
  }, []);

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
          <div className="text-center mb-8 sm:mb-12 md:mb-16 relative">
            <h2
              className="font-americana text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-wide mb-4"
              style={{ color: '#8B5A2B' }}
            >
              Featured Collections
            </h2>
            <button
              onClick={() => router.push('/login')}
              className="absolute top-0 right-0 flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full transition-all duration-300 hover:scale-110 group"
              style={{ backgroundColor: '#8B5A2B' }}
              title="Add new collection"
            >
              <FaPlus className="text-white text-sm sm:text-base md:text-lg group-hover:rotate-90 transition-transform duration-300" />
            </button>
            <div className="w-20 h-1 bg-[#8B5A2B] mx-auto mb-4 sm:mb-6"></div>
            <p
              className="font-[SourceSansPro] text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl mx-auto"
              style={{ color: '#1E1E1E' }}
            >
              Each piece in our collection is carefully selected to bring
              warmth, elegance, and functionality to your home.
            </p>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8B5A2B]"></div>
            </div>
          )}

          {/* Collections Grid */}
          {!loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
              {collections.length === 0 ? (
                <div className="col-span-full text-center py-12">
                  <p className="font-[SourceSansPro] text-gray-500 text-lg">
                    No collections available yet.
                  </p>
                </div>
              ) : (
                collections.map((item) => {
                  // Clean invisible Unicode characters from title for link
                  const cleanTitle =
                    typeof item.title === 'string'
                      ? item.title.replace(/[\u200B-\u200D\uFEFF\u2060]/g, '').trim()
                      : item.title;
                  return (
                    <Link
                      key={item.id}
                      href={`/services?category=${encodeURIComponent(cleanTitle)}`}
                      className="group relative overflow-hidden rounded-lg shadow-lg transition-transform duration-300 hover:scale-[1.02] block cursor-pointer"
                    >
                      {/* Media */}
                      <div className="relative aspect-square overflow-hidden">
                        {item.media_type === 'image' ? (
                          <img
                            src={item.media_url}
                            alt={item.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        ) : (
                          <video
                            src={item.media_url}
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        )}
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
                      </div>
                    </Link>
                  );
                })
              )}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <CTA />
    </div>
  );
}
