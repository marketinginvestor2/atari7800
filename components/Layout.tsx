import React from 'react';
import { Nav } from './Nav';
import { Footer } from './Footer';
import { StickyBar } from './StickyBar';
import { Outlet } from 'react-router-dom';
import ScrollToTop from './ScrollToTop';

export const Layout: React.FC = () => {
  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-atari-red selection:text-white flex flex-col">
      {/* CRT Scanline Effect Overlay */}
      <div className="scanline pointer-events-none fixed inset-0 z-[100] opacity-20 h-screen w-screen"></div>
      
      <ScrollToTop />
      <Nav />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <StickyBar />
    </div>
  );
};