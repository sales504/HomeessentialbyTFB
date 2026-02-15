'use client';

import Link from 'next/link';
import { FaLinkedin, FaInstagram, FaFacebookSquare } from 'react-icons/fa';

export default function Share() {
  return (
    <div className="hidden xl:flex absolute right-8 top-1/2 -translate-y-1/2 z-50 flex-col items-center gap-4">
      <p className="text-lg font-bold uppercase text-white mb-2 rotate-90 origin-center">
        Share
      </p>
      <div className="w-0.5 h-12" style={{ backgroundColor: '#8B5A2B' }}></div>
      <div className="flex flex-col gap-4 text-white">
        <Link
          href="https://linkedin.com"
          className="transition-colors duration-300 hover:opacity-70"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin className="h-auto w-7" />
        </Link>
        <Link
          href="https://instagram.com"
          className="transition-colors duration-300 hover:opacity-70"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaInstagram className="h-auto w-7" />
        </Link>
        <Link
          href="https://facebook.com"
          className="transition-colors duration-300 hover:opacity-70"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaFacebookSquare className="h-auto w-7" />
        </Link>
      </div>
    </div>
  );
}
