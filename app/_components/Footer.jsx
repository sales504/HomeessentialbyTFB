import Link from 'next/link';
import Image from 'next/image';
import { FaLinkedin, FaInstagram, FaFacebookSquare } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer
      className="w-full py-10 px-8 md:px-16 lg:px-24"
      style={{ backgroundColor: '#F6F3EF' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="space-y-3">
            <Image
              src="/Logo-tfb.png"
              alt="The Furnishing Boutique"
              width={50}
              height={50}
              className="object-contain mb-1"
            />
            <h3
              className="font-americana text-lg uppercase tracking-wider"
              style={{ color: '#8B5A2B' }}
            >
              The Furnishing Boutique
            </h3>
            <p
              className="font-[SourceSansPro] text-sm leading-relaxed"
              style={{ color: '#1E1E1E' }}
            >
              Finely curated home essentials crafted with timeless elegance and
              modern design.
            </p>
            {/* Social Media Links */}
            <div className="flex gap-3 pt-2">
              <Link
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity duration-300 hover:opacity-70"
              >
                <FaLinkedin className="w-5 h-5" style={{ color: '#8B5A2B' }} />
              </Link>
              <Link
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity duration-300 hover:opacity-70"
              >
                <FaInstagram className="w-5 h-5" style={{ color: '#8B5A2B' }} />
              </Link>
              <Link
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity duration-300 hover:opacity-70"
              >
                <FaFacebookSquare
                  className="w-5 h-5"
                  style={{ color: '#8B5A2B' }}
                />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="font-americana text-base uppercase tracking-wider mb-3"
              style={{ color: '#8B5A2B' }}
            >
              Quick Links
            </h4>
            <ul className="space-y-1.5">
              <li>
                <Link
                  href="/about"
                  className="font-[SourceSansPro] text-sm transition-opacity duration-300 hover:opacity-70"
                  style={{ color: '#1E1E1E' }}
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/collections"
                  className="font-[SourceSansPro] text-sm transition-opacity duration-300 hover:opacity-70"
                  style={{ color: '#1E1E1E' }}
                >
                  Our Collection
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="font-[SourceSansPro] text-sm transition-opacity duration-300 hover:opacity-70"
                  style={{ color: '#1E1E1E' }}
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="font-[SourceSansPro] text-sm transition-opacity duration-300 hover:opacity-70"
                  style={{ color: '#1E1E1E' }}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4
              className="font-americana text-base uppercase tracking-wider mb-3"
              style={{ color: '#8B5A2B' }}
            >
              Products
            </h4>
            <ul
              className="space-y-1.5 font-[SourceSansPro] text-sm"
              style={{ color: '#1E1E1E' }}
            >
              <li>Bedsheets</li>
              <li>Cushions</li>
              <li>Table linen</li>
              <li>Kitchen linen</li>
              <li>Bed linen</li>
              <li>Towels</li>
              <li>Blankets</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4
              className="font-americana text-base uppercase tracking-wider mb-3"
              style={{ color: '#8B5A2B' }}
            >
              Contact Us
            </h4>
            <ul
              className="space-y-1.5 font-[SourceSansPro] text-sm"
              style={{ color: '#1E1E1E' }}
            >
              <li>Panipat, India</li>
              <li>Email: sales@homeessentialsbytfb.com</li>
              <li>Phone: +91 9812080444</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div
          className="h-px w-full mb-3"
          style={{ backgroundColor: '#E8E2D9' }}
        ></div>

        {/* Copyright */}
        <div className="text-center">
          <p
            className="font-[SourceSansPro] text-xs"
            style={{ color: '#1E1E1E' }}
          >
            © {new Date().getFullYear()} The Furnishing Boutique by Parul. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
