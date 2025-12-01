import React, { useState, useEffect } from 'react';
import { NAV_LINKS } from '../constants';
import { Menu, X } from 'lucide-react';
import { Button } from './Button';
import { Link, useLocation } from 'react-router-dom';

export const Nav: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // If we aren't on home, we just want a simple "Back to Home" style or main links redirect to home anchors
  const getHref = (href: string) => isHome ? href : `/${href}`;

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/95 border-b border-gray-800 py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo Area */}
        <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-atari-red rounded-sm transform rotate-45 flex items-center justify-center shadow-[0_0_10px_#E4002B] group-hover:shadow-[0_0_20px_#E4002B] transition-shadow">
                <div className="w-4 h-4 bg-black transform -rotate-45"></div>
            </div>
            <span className="font-display font-bold text-2xl tracking-tighter text-white">ATARI<span className="text-atari-red">7800+</span></span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => (
                <a 
                    key={link.label} 
                    href={getHref(link.href)} 
                    className="text-sm uppercase tracking-widest font-bold text-gray-300 hover:text-white transition-colors"
                >
                    {link.label}
                </a>
            ))}
            <Link to="/accessories" className="text-sm uppercase tracking-widest font-bold text-gray-300 hover:text-white transition-colors">
                Accessories
            </Link>
            <Button size="sm" variant="outline">Buy Now</Button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-black border-b border-gray-800 p-6 flex flex-col gap-4">
             {NAV_LINKS.map(link => (
                <a 
                    key={link.label} 
                    href={getHref(link.href)} 
                    className="text-lg uppercase font-bold text-white py-2 border-b border-gray-800"
                    onClick={() => setIsOpen(false)}
                >
                    {link.label}
                </a>
            ))}
            <Link 
                to="/accessories" 
                className="text-lg uppercase font-bold text-white py-2 border-b border-gray-800"
                onClick={() => setIsOpen(false)}
            >
                Accessories
            </Link>
            <Link 
                to="/contact" 
                className="text-lg uppercase font-bold text-white py-2 border-b border-gray-800"
                onClick={() => setIsOpen(false)}
            >
                Contact
            </Link>
            <div className="pt-4">
                <Button fullWidth onClick={() => setIsOpen(false)}>Buy Now</Button>
            </div>
        </div>
      )}
    </nav>
  );
};