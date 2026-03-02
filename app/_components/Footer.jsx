import Link from 'next/link';
import Image from 'next/image';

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
          <div className="space-y-2">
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
            <div className="flex gap-5 pt-1">
              <Link
                href="https://www.instagram.com/homeessentials_by_tfb?igsh=bG53c2ZqeHV0cHY="
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity duration-300 hover:opacity-70"
              >
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    width="24"
                    height="24"
                    rx="6"
                    fill="url(#instagram-gradient)"
                  />
                  <path
                    d="M12 7.5C9.51 7.5 7.5 9.51 7.5 12C7.5 14.49 9.51 16.5 12 16.5C14.49 16.5 16.5 14.49 16.5 12C16.5 9.51 14.49 7.5 12 7.5ZM12 15C10.34 15 9 13.66 9 12C9 10.34 10.34 9 12 9C13.66 9 15 10.34 15 12C15 13.66 13.66 15 12 15Z"
                    fill="white"
                  />
                  <circle cx="16.8" cy="7.2" r="1.05" fill="white" />
                  <path
                    d="M16 3H8C5.24 3 3 5.24 3 8V16C3 18.76 5.24 21 8 21H16C18.76 21 21 18.76 21 16V8C21 5.24 18.76 3 16 3ZM19.5 16C19.5 17.93 17.93 19.5 16 19.5H8C6.07 19.5 4.5 17.93 4.5 16V8C4.5 6.07 6.07 4.5 8 4.5H16C17.93 4.5 19.5 6.07 19.5 8V16Z"
                    fill="white"
                  />
                  <defs>
                    <linearGradient
                      id="instagram-gradient"
                      x1="3"
                      y1="21"
                      x2="21"
                      y2="3"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#FED576" />
                      <stop offset="0.26" stopColor="#F47133" />
                      <stop offset="0.61" stopColor="#BC3081" />
                      <stop offset="1" stopColor="#4C63D2" />
                    </linearGradient>
                  </defs>
                </svg>
              </Link>
              <Link
                href="https://www.facebook.com/share/1DKCrkecra/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity duration-300 hover:opacity-70"
              >
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="12" cy="12" r="12" fill="#1877F2" />
                  <path
                    d="M13.5 21.8812V13.2393H16.0614L16.4355 10.3195H13.5V8.46178C13.5 7.63034 13.7309 7.06695 14.9478 7.06695L16.5361 7.06626V4.4543C16.2625 4.41754 15.3584 4.33594 14.2991 4.33594C12.0838 4.33594 10.574 5.68459 10.574 8.16822V10.3195H8V13.2393H10.574V21.8812H13.5Z"
                    fill="white"
                  />
                </svg>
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
                  Products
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
              Collections
            </h4>
            <ul
              className="space-y-1.5 font-[SourceSansPro] text-sm"
              style={{ color: '#1E1E1E' }}
            >
              <li>Floor rugs</li>
              <li>Cushions</li>
              <li>Table linens</li>
              <li>Home utilities</li>
              <li>Bed linens</li>
              <li>Towels</li>
              <li>Ottoman</li>
              <li>⁠Kids collection</li>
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
              <li>G3, old industrial area, Panipat, India</li>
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
