'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { FaPlus } from 'react-icons/fa';
import Process from './_components/Process';
import { supabase } from '../../_Services/SupabaseClient';

export default function ServicesClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [categories, setCategories] = useState(['All']);

  // Fetch categories from collections table
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data, error } = await supabase
          .from('collections')
          .select('title')
          .order('created_at', { ascending: false });

        if (error) throw error;

        const categoryTitles = data.map((item) => item.title);
        setCategories(['All', ...categoryTitles]);
      } catch (error) {
        console.error('Error fetching categories:', error);
        // Fallback to default categories
        setCategories([
          'All',
          'Bed Linens',
          'Ottoman',
          'Table Linens',
          'Floor Rugs',
          'Cushions',
          'Home Utilities',
          'Towels',
          'Kids Collection',
          'Others',
        ]);
      }
    };

    fetchCategories();
  }, []);

  // Read category from URL parameter
  useEffect(() => {
    const categoryFromUrl = searchParams.get('category');
    if (categoryFromUrl) {
      // Clean invisible Unicode characters
      const cleanedParam = categoryFromUrl
        .replace(/[\u200B-\u200D\uFEFF\u2060]/g, '')
        .trim();

      const matchedCategory = categories.find(
        (cat) => cat.toLowerCase() === cleanedParam.toLowerCase(),
      );
      if (matchedCategory && matchedCategory !== selectedCategory) {
        setSelectedCategory(matchedCategory);
      } else if (!matchedCategory && selectedCategory !== 'All') {
        setSelectedCategory('All');
      }
    } else if (selectedCategory !== 'All') {
      setSelectedCategory('All');
    }
  }, [searchParams, categories]);

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    // Clean invisible Unicode characters
    const cleanedCategory = category
      .replace(/[\u200B-\u200D\uFEFF\u2060]/g, '')
      .trim();

    if (category === 'All') {
      router.push('/services');
    } else {
      router.push(`/services?category=${encodeURIComponent(cleanedCategory)}`);
    }
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);

      console.log('=== FETCH PRODUCTS ===');
      console.log('Selected Category:', selectedCategory);

      let query = supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      // Filter by category if not "All"
      if (selectedCategory !== 'All') {
        // Try to match with the cleaned category name
        const cleanedCategory = selectedCategory
          .replace(/[\u200B-\u200D\uFEFF\u2060]/g, '')
          .trim();
        console.log('Cleaned Category:', cleanedCategory);
        console.log('Applying filter: categories =', cleanedCategory);

        query = query.eq('categories', cleanedCategory);
      }

      const { data, error } = await query;

      if (error) {
        console.error('Supabase error:', error);
        throw error;
      }

      console.log('Products returned:', data?.length || 0);

      // Log first few products to see their categories
      if (data && data.length > 0) {
        console.log('Sample products with categories:');
        data.slice(0, 3).forEach((p) => {
          console.log(`- "${p.title}": categories = "${p.categories}"`);
        });
      }

      setProducts(data || []);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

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
            Our Products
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
              href="/login"
              className="absolute top-0 right-0 flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full transition-all duration-300 hover:scale-110 group"
              style={{ backgroundColor: '#8B5A2B' }}
              title="Add new product"
            >
              <FaPlus className="text-white text-sm sm:text-base md:text-lg group-hover:rotate-90 transition-transform duration-300" />
            </Link>
            <div className="w-20 h-1 bg-[#8B5A2B] mx-auto mb-4 sm:mb-6"></div>
            <p
              className="font-[SourceSansPro] text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl mx-auto mb-6"
              style={{ color: '#1E1E1E' }}
            >
              Each product is carefully selected to bring warmth, elegance, and
              functionality to your home.
            </p>

            {/* Filter Dropdown */}
            <div className="flex justify-center items-center gap-3 mb-6">
              <label
                htmlFor="category-filter"
                className="font-[SourceSansPro] text-sm sm:text-base font-medium"
                style={{ color: '#8B5A2B' }}
              >
                Filter by Category:
              </label>
              <select
                id="category-filter"
                value={selectedCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="px-4 py-2 sm:px-6 sm:py-3 rounded-lg font-[SourceSansPro] text-sm sm:text-base border-2 focus:outline-none focus:ring-2 focus:ring-opacity-50 transition-all cursor-pointer"
                style={{
                  backgroundColor: '#F6F3EF',
                  borderColor: '#8B5A2B',
                  color: '#8B5A2B',
                }}
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {!loading && (
              <p
                className="font-[SourceSansPro] text-sm sm:text-base"
                style={{ color: '#8B5A2B' }}
              >
                {products.length}{' '}
                {products.length === 1 ? 'product' : 'products'} found
              </p>
            )}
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
                    {selectedCategory === 'All'
                      ? 'No products available yet.'
                      : `No products found in ${selectedCategory}.`}
                  </p>
                </div>
              ) : (
                products.map((product) => (
                  <div
                    key={product.id}
                    className="group relative overflow-hidden rounded-lg shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-[1.02]"
                    style={{ backgroundColor: '#E8E2D9' }}
                  >
                    {/* Media Container */}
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
                ))
              )}
            </div>
          )}
        </div>
      </section>

      {/* Process Section */}
      <Process />
    </div>
  );
}
