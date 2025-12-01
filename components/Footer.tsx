import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-gray-900 py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
                <Link to="/" className="font-display font-bold text-3xl tracking-tighter text-white mb-6 block">ATARI<span className="text-atari-red">7800+</span></Link>
                <p className="text-gray-500 max-w-sm">
                    Relive the golden age of gaming with the officially licensed recreation of the 1986 classic. 
                    Modern connectivity, timeless gameplay.
                </p>
            </div>
            <div>
                <h4 className="text-white font-bold uppercase mb-4">Product</h4>
                <ul className="space-y-2 text-gray-500 text-sm">
                    <li><Link to="/" className="hover:text-atari-red transition-colors">Overview</Link></li>
                    <li><Link to="/accessories" className="hover:text-atari-red transition-colors">Accessories</Link></li>
                    {/* Using simple anchor links for homepage sections if on homepage, otherwise linking to root */}
                    <li><a href="/#compatibility" className="hover:text-atari-red transition-colors">Games List</a></li>
                    <li><a href="/#specs" className="hover:text-atari-red transition-colors">Tech Specs</a></li>
                </ul>
            </div>
            <div>
                <h4 className="text-white font-bold uppercase mb-4">Support & Legal</h4>
                <ul className="space-y-2 text-gray-500 text-sm">
                    <li><Link to="/manuals" className="hover:text-atari-red transition-colors">Manuals</Link></li>
                    <li><Link to="/warranty" className="hover:text-atari-red transition-colors">Warranty</Link></li>
                    <li><Link to="/contact" className="hover:text-atari-red transition-colors">Contact Us</Link></li>
                    <li><Link to="/privacy" className="hover:text-atari-red transition-colors">Privacy Policy</Link></li>
                    <li><Link to="/terms" className="hover:text-atari-red transition-colors">Terms of Service</Link></li>
                </ul>
            </div>
        </div>
        
        <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 text-sm text-center md:text-left">
                &copy; {new Date().getFullYear()} Atari Interactive, Inc. All rights reserved. Atari and the Atari logo are trademarks of Atari Interactive, Inc.
            </p>
            <p className="text-gray-700 text-xs max-w-md text-center md:text-right">
                <Link to="/disclosure" className="hover:text-gray-500 transition-colors">DISCLAIMER: This site is a participant in the Amazon Services LLC Associates Program. 
                As an Amazon Associate, we earn from qualifying purchases linking to Amazon.com.</Link>
            </p>
        </div>
      </div>
    </footer>
  );
};