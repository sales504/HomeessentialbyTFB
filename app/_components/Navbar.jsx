'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav
      className="w-full py-4 px-6 md:px-10 lg:px-12 relative z-50 shadow-sm"
      style={{
        borderBottom: '2px solid #E8E2D9',
        backgroundColor: '#F6F3EF',
        backdropFilter: 'blur(10px)',
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left Side - Logo */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-1 group">
            <div className="relative">
              <Image
                src="/Logo-tfb.png"
                alt="The Furnishing Boutique"
                width={70}
                height={70}
                className="object-contain transition-transform translate-y-1 sm:translate-y-0 md:translate-y-0 duration-300 group-hover:scale-105 sm:w-[70px] md:h-[70px] lg:w-[80px] lg:h-[80px]"
              />
            </div>
            <div className="hidden sm:flex flex-col justify-center -translate-y-2">
              <span
                className="font-americana uppercase text-sm md:text-base lg:text-lg tracking-wide font-semibold"
                style={{ color: '#8B5A2B' }}
              >
                The Furnishing Boutique
              </span>
              <span
                className="font-americana text-[10px] md:text-xs lg:text-sm tracking-widest opacity-80"
                style={{ color: '#8B5A2B' }}
              >
                Home Essentials
              </span>
            </div>
          </Link>
        </div>

        {/* Right Side - Navigation Links (Desktop) */}
        <div className="hidden lg:flex items-center gap-8 xl:gap-10">
          <Link
            href="/about"
            className="relative font-americana uppercase text-sm tracking-wider font-medium transition-all duration-300 hover:scale-105 group"
            style={{ color: '#8B5A2B' }}
          >
            About
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-current transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link
            href="/collections"
            className="relative font-americana uppercase text-sm tracking-wider font-medium transition-all duration-300 hover:scale-105 group"
            style={{ color: '#8B5A2B' }}
          >
            Collections
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-current transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link
            href="/services"
            className="relative font-americana uppercase text-sm tracking-wider font-medium transition-all duration-300 hover:scale-105 group"
            style={{ color: '#8B5A2B' }}
          >
            Products
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-current transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link
            href="/contact"
            className="px-6 py-2.5 rounded-full font-americana uppercase text-sm tracking-wider font-medium transition-all duration-300 hover:scale-105 hover:shadow-md"
            style={{
              color: '#F6F3EF',
              backgroundColor: '#8B5A2B',
              border: '2px solid #8B5A2B',
            }}
          >
            Contact
          </Link>
        </div>

        {/* Mobile Menu Toggle - RIGHT SIDE */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-2xl p-2 rounded-lg transition-all duration-300 hover:bg-opacity-10 hover:bg-[#8B5A2B]"
          style={{ color: '#8B5A2B' }}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 transition-all duration-300 ${
          mobileMenuOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
        style={{
          backgroundColor: '#F6F3EF',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        }}
      >
        <div className="flex flex-col py-4 px-6 gap-1">
          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="font-americana uppercase text-sm tracking-wider font-medium py-3 px-4 rounded-lg transition-all duration-300 hover:bg-opacity-10 hover:bg-[#8B5A2B] hover:pl-6"
            style={{ color: '#8B5A2B' }}
          >
            About
          </Link>
          <Link
            href="/collections"
            onClick={() => setMobileMenuOpen(false)}
            className="font-americana uppercase text-sm tracking-wider font-medium py-3 px-4 rounded-lg transition-all duration-300 hover:bg-opacity-10 hover:bg-[#8B5A2B] hover:pl-6"
            style={{ color: '#8B5A2B' }}
          >
            Collections
          </Link>
          <Link
            href="/services"
            onClick={() => setMobileMenuOpen(false)}
            className="font-americana uppercase text-sm tracking-wider font-medium py-3 px-4 rounded-lg transition-all duration-300 hover:bg-opacity-10 hover:bg-[#8B5A2B] hover:pl-6"
            style={{ color: '#8B5A2B' }}
          >
            Products
          </Link>
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="font-americana uppercase text-sm tracking-wider font-medium py-3 px-4 mt-2 rounded-full text-center transition-all duration-300 hover:shadow-md"
            style={{
              color: '#F6F3EF',
              backgroundColor: '#8B5A2B',
            }}
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
