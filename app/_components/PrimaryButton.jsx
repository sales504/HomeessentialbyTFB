'use client';

import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';

export default function PrimaryButton({ to, children, borderColor = 'brown' }) {
  return (
    <Link
      href={to}
      className={`relative inline-flex items-center gap-1.5 px-6 py-3 sm:px-8 sm:py-4 text-xs sm:text-sm font-bold uppercase transition-all duration-300 before:absolute before:left-2 sm:before:left-3 before:top-[-8px] sm:before:top-[-12px] before:z-[-1] before:h-full before:w-full before:border before:border-solid before:transition-all before:duration-500 hover:before:translate-x-[-8px] sm:hover:before:translate-x-[-12px] hover:before:translate-y-[8px] sm:hover:before:translate-y-[12px] ${
        borderColor === 'cream'
          ? 'before:border-[#E8E2D9]'
          : 'before:border-[#8B5A2B]'
      }`}
      style={{
        backgroundColor: '#F6F3EF',
        color: '#8B5A2B',
      }}
    >
      {children}
      <FaArrowRight
        className="h-auto w-3 sm:w-3.5"
        style={{ color: '#8B5A2B' }}
      />
    </Link>
  );
}
