'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FaArrowLeft } from 'react-icons/fa';
import { supabase } from '../../../_Services/SupabaseClient';

export default function Login() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Use Supabase Auth to sign in
      const { data, error: authError } = await supabase.auth.signInWithPassword(
        {
          email: formData.email,
          password: formData.password,
        },
      );

      if (authError) {
        setError('Invalid email or password');
        setLoading(false);
        return;
      }

      // Store authentication in localStorage
      localStorage.setItem('isAdminAuthenticated', 'true');
      localStorage.setItem(
        'adminUser',
        JSON.stringify({
          email: data.user.email,
          id: data.user.id,
        }),
      );

      // Redirect to dashboard
      router.push('/admin/dashboard');
    } catch (err) {
      console.error('Login error:', err);
      setError('An error occurred. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen" style={{ backgroundColor: '#F6F3EF' }}>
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
            Login
          </h1>
        </div>
      </section>

      {/* Login Form */}
      <section className="w-full py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8">
        <div className="max-w-md mx-auto">
          {/* Back Button */}
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 mb-6 sm:mb-8 text-[#8B5A2B] hover:text-[#6D4522] transition-colors"
          >
            <FaArrowLeft />
            <span className="font-[SourceSansPro]">Back to Collections</span>
          </Link>

          <div className="bg-white rounded-lg shadow-xl p-6 sm:p-8 md:p-10">
            <h2
              className="font-americana text-2xl sm:text-3xl md:text-4xl tracking-wide text-center mb-6"
              style={{ color: '#8B5A2B' }}
            >
              Login to Access
            </h2>
            <div className="w-20 h-1 bg-[#8B5A2B] mx-auto mb-8"></div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4">
                <span className="block sm:inline">{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block font-[SourceSansPro] text-sm sm:text-base mb-2"
                  style={{ color: '#1E1E1E' }}
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-[#E8E2D9] rounded-lg focus:outline-none focus:border-[#8B5A2B] transition-colors font-[SourceSansPro]"
                  placeholder="Enter your email"
                  style={{ backgroundColor: '#F6F3EF' }}
                />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="block font-[SourceSansPro] text-sm sm:text-base mb-2"
                  style={{ color: '#1E1E1E' }}
                >
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-[#E8E2D9] rounded-lg focus:outline-none focus:border-[#8B5A2B] transition-colors font-[SourceSansPro]"
                  placeholder="Enter your password"
                  style={{ backgroundColor: '#F6F3EF' }}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 sm:py-4 rounded-lg font-americana text-base sm:text-lg tracking-wide uppercase transition-all duration-300 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  backgroundColor: '#8B5A2B',
                  color: '#F6F3EF',
                }}
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
