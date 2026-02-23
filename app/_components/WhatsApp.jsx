'use client';

import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa';

export default function WhatsApp() {
  const whatsappNumber = '9812080444';
  const whatsappMessage =
    'Hello! I would like to know more about your products.';
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <Link
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-40 group"
      title="Chat with us on WhatsApp"
    >
      {/* Button Container */}
      <div
        className="flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full shadow-lg transition-all duration-300 hover:scale-110 active:scale-95"
        style={{ backgroundColor: '#25D366' }}
      >
        <FaWhatsapp className="text-white text-2xl sm:text-3xl" />
      </div>

      {/* Tooltip on Hover */}
      <div className="absolute bottom-full right-0 mb-2 bg-[#8B5A2B] text-white px-3 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        Chat with us
      </div>
    </Link>
  );
}
