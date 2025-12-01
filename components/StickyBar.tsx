import React, { useState, useEffect } from 'react';
import { Button } from './Button';
import { PRODUCT_PRICE } from '../constants';

export const StickyBar: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight * 0.8;
      if (window.scrollY > heroHeight) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      className={`
        fixed bottom-0 left-0 w-full z-50 bg-black/90 backdrop-blur-md border-t border-gray-800
        transform transition-transform duration-300 ease-in-out
        ${visible ? 'translate-y-0' : 'translate-y-full'}
      `}
    >
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="hidden md:flex flex-col">
            <span className="text-white font-display font-bold text-lg leading-none">Atari 7800+</span>
            <span className="text-gray-400 text-xs uppercase tracking-wide">In Stock</span>
        </div>
        
        <div className="flex items-center gap-6 flex-1 md:flex-none justify-between md:justify-end">
             <span className="text-xl md:text-2xl font-bold text-white mr-4">{PRODUCT_PRICE}</span>
             <Button size="md" className="shadow-none">Buy Now</Button>
        </div>
      </div>
    </div>
  );
};