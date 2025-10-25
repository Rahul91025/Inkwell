import Link from "next/link";
import { useState } from "react";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="glass sticky top-0 z-50 border-b border-white/10 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-white hover:text-white/80 transition-colors duration-300">
            Inkwell
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="text-white/70 hover:text-white transition-colors duration-300">
              Home
            </Link>
            <Link href="/posts" className="text-white/70 hover:text-white transition-colors duration-300">
              Stories
            </Link>
            <Link href="/categories" className="text-white/70 hover:text-white transition-colors duration-300">
              Categories
            </Link>
            <Link href="/dashboard/posts" className="bg-white text-black px-4 py-2 border border-white hover:bg-black hover:text-white transition-all duration-300">
              Dashboard
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white focus:outline-none"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-white/10 pt-4">
            <div className="flex flex-col space-y-4">
              <Link
                href="/"
                className="text-white/70 hover:text-white transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/posts"
                className="text-white/70 hover:text-white transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Stories
              </Link>
              <Link
                href="/categories"
                className="text-white/70 hover:text-white transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Categories
              </Link>
              <Link
                href="/dashboard/posts"
                className="bg-white text-black px-4 py-2 border border-white text-center hover:bg-black hover:text-white transition-all duration-300"
                onClick={() => setIsOpen(false)}
              >
                Dashboard
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
