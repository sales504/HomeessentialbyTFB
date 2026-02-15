'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav
      className="w-full py-3 px-4 md:px-8 relative z-50"
      style={{ borderBottom: '1px solid #E8E2D9', backgroundColor: '#F6F3EF' }}
    >
      <div className="max-w-8xl mx-auto flex items-center justify-between">
        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-2xl transition-opacity hover:opacity-70"
          style={{ color: '#8B5A2B' }}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Left Side - About, Portfolio - Desktop Only */}
        <div className="hidden lg:flex gap-6 xl:gap-8 flex-1">
          <Link
            href="/About"
            className="font-americana uppercase text-xs xl:text-sm tracking-wider hover:opacity-70 transition-opacity"
            style={{ color: '#8B5A2B' }}
          >
            About
          </Link>
          <Link
            href="/Portfolio"
            className="font-americana uppercase text-xs xl:text-sm tracking-wider hover:opacity-70 transition-opacity"
            style={{ color: '#8B5A2B' }}
          >
            Portfolio
          </Link>
        </div>

        {/* Center - Logo */}
        <div className="flex-1 lg:flex-initial flex items-center flex-col justify-center gap-0.5">
          <Link href="/" className="flex flex-col items-center gap-0">
            <Image
              src="/Logo-tfb.png"
              alt="The Furnishing Boutique"
              width={50}
              height={50}
              className="object-contain md:w-[60px] md:h-[60px]"
            />
            <span
              className="font-americana uppercase text-[9px] md:text-xs tracking-wider text-center"
              style={{ color: '#8B5A2B' }}
            >
              The Furnishing Boutique
            </span>
            <span
              className="font-americana text-[8px] md:text-xs tracking-wider hidden sm:block"
              style={{ color: '#8B5A2B' }}
            >
              Home essentials
            </span>
          </Link>
        </div>

        {/* Right Side - Services, Contact - Desktop Only */}
        <div className="hidden lg:flex gap-6 xl:gap-8 flex-1 justify-end">
          <Link
            href="/Services"
            className="font-americana uppercase text-xs xl:text-sm tracking-wider hover:opacity-70 transition-opacity"
            style={{ color: '#8B5A2B' }}
          >
            Services
          </Link>
          <Link
            href="/Contact"
            className="font-americana uppercase text-xs xl:text-sm tracking-wider hover:opacity-70 transition-opacity"
            style={{ color: '#8B5A2B' }}
          >
            Contact
          </Link>
        </div>

        {/* Spacer for mobile */}
        <div className="lg:hidden w-8"></div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden absolute top-full left-0 right-0 py-6 px-4 shadow-lg"
          style={{ backgroundColor: '#F6F3EF' }}
        >
          <div className="flex flex-col gap-4 items-center">
            <Link
              href="/About"
              onClick={() => setMobileMenuOpen(false)}
              className="font-americana uppercase text-base tracking-wider hover:opacity-70 transition-opacity w-full text-center py-2"
              style={{ color: '#8B5A2B' }}
            >
              About
            </Link>
            <Link
              href="/Portfolio"
              onClick={() => setMobileMenuOpen(false)}
              className="font-americana uppercase text-base tracking-wider hover:opacity-70 transition-opacity w-full text-center py-2"
              style={{ color: '#8B5A2B' }}
            >
              Portfolio
            </Link>
            <Link
              href="/Services"
              onClick={() => setMobileMenuOpen(false)}
              className="font-americana uppercase text-base tracking-wider hover:opacity-70 transition-opacity w-full text-center py-2"
              style={{ color: '#8B5A2B' }}
            >
              Services
            </Link>
            <Link
              href="/Contact"
              onClick={() => setMobileMenuOpen(false)}
              className="font-americana uppercase text-base tracking-wider hover:opacity-70 transition-opacity w-full text-center py-2"
              style={{ color: '#8B5A2B' }}
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
