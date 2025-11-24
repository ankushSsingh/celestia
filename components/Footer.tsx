import React from 'react';
import { Twitter, Instagram, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="z-10 bg-black/20 backdrop-blur-sm border-t border-white/5 mt-12">
      <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-gray-400 text-sm font-sans">
          &copy; {new Date().getFullYear()} Celestia AI. The stars guide us.
        </div>
        <div className="flex gap-6">
          <a href="#" className="text-gray-400 hover:text-mystic-gold transition-colors"><Twitter size={20} /></a>
          <a href="#" className="text-gray-400 hover:text-mystic-gold transition-colors"><Instagram size={20} /></a>
          <a href="#" className="text-gray-400 hover:text-mystic-gold transition-colors"><Mail size={20} /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;