import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sparkles, Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const NavLink: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => (
    <Link
      to={to}
      className={`relative px-4 py-2 font-serif text-lg tracking-wide transition-colors duration-300 ${
        isActive(to) ? 'text-mystic-gold' : 'text-gray-300 hover:text-white'
      }`}
      onClick={() => setIsMenuOpen(false)}
    >
      {children}
      {isActive(to) && (
        <span className="absolute bottom-0 left-1/2 w-1 h-1 -translate-x-1/2 bg-mystic-gold rounded-full shadow-[0_0_10px_#ffd700]" />
      )}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 bg-mystic-900/80 backdrop-blur-md border-b border-white/5">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative">
            <Sparkles className="w-8 h-8 text-mystic-gold group-hover:animate-spin-slow transition-transform" />
            <div className="absolute inset-0 bg-mystic-gold blur-md opacity-20 group-hover:opacity-40 transition-opacity" />
          </div>
          <span className="text-2xl font-serif font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-200 to-indigo-400">
            Celestia
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/reading">Get a Reading</NavLink>
          <NavLink to="/pricing">Pricing</NavLink>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-mystic-900/95 backdrop-blur-xl border-b border-white/10 p-4 flex flex-col gap-4 shadow-xl">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/reading">Get a Reading</NavLink>
          <NavLink to="/pricing">Pricing</NavLink>
        </div>
      )}
    </header>
  );
};

export default Header;