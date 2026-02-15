import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  return (
    <nav
      className="w-full py-3 px-8"
      style={{ borderBottom: '1px solid #E8E2D9', backgroundColor: '#F6F3EF' }}
    >
      <div className="max-w-8xl mx-auto flex items-center justify-between">
        {/* Left Side - About, Portfolio */}
        <div className="flex gap-8 flex-1">
          <Link
            href="/About"
            className="font-americana uppercase text-sm tracking-wider hover:opacity-70 transition-opacity"
            style={{ color: '#8B5A2B' }}
          >
            About
          </Link>
          <Link
            href="/Portfolio"
            className="font-americana uppercase text-sm tracking-wider hover:opacity-70 transition-opacity"
            style={{ color: '#8B5A2B' }}
          >
            Portfolio
          </Link>
        </div>

        {/* Center - Logo */}
        <div className="flex-1 flex items-center flex-col justify-center gap-1">
          <Link href="/" className="flex flex-col items-center gap-0.5">
            <Image
              src="/Logo-tfb.png"
              alt="The Furnishing Boutique"
              width={60}
              height={60}
              className="object-contain"
            />
            <span
              className="font-americana uppercase text-xs tracking-wider"
              style={{ color: '#8B5A2B' }}
            >
              The Furnishing Boutique
            </span>
            <span
              className="font-americana text-xs tracking-wider"
              style={{ color: '#8B5A2B' }}
            >
              Home essentials
            </span>
          </Link>
        </div>

        {/* Right Side - Services, Contact */}
        <div className="flex gap-8 flex-1 justify-end">
          <Link
            href="/Services"
            className="font-americana uppercase text-sm tracking-wider hover:opacity-70 transition-opacity"
            style={{ color: '#8B5A2B' }}
          >
            Services
          </Link>
          <Link
            href="/Contact"
            className="font-americana uppercase text-sm tracking-wider hover:opacity-70 transition-opacity"
            style={{ color: '#8B5A2B' }}
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
