import React from 'react';
import { Button } from './Button';
import { ChevronDown, Gamepad2, Tv, Zap } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-atari-black/80 to-atari-black z-10"></div>
        <img 
          src="https://picsum.photos/1920/1080?grayscale" 
          alt="Atari 7800+ Background" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-atari-red/10 via-transparent to-transparent"></div>
      </div>

      <div className="relative z-20 container mx-auto px-6 text-center">
        <div className="inline-block mb-4 px-4 py-1 border border-atari-red/50 bg-atari-red/10 rounded-full">
          <span className="text-atari-red font-display tracking-[0.2em] text-sm font-bold uppercase">The Official Remake</span>
        </div>
        
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold uppercase tracking-tighter leading-none mb-6 text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-200 to-gray-500 drop-shadow-2xl">
          Atari 7800<span className="text-atari-red">+</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
          The icon returns. Play your favorite <span className="text-white font-bold">2600</span> and <span className="text-white font-bold">7800</span> cartridges on modern televisions with HDMI output and wireless freedom.
        </p>
        
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-16">
          <Button size="lg" className="rounded-sm">Get Yours on Amazon</Button>
          <Button variant="outline" size="lg" className="rounded-sm" icon={false}>Watch Trailer</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto border-t border-gray-800 pt-8">
          <div className="flex flex-col items-center">
            <Tv className="w-8 h-8 text-atari-red mb-2" />
            <h3 className="font-display font-bold text-lg uppercase">HDMI Output</h3>
            <p className="text-sm text-gray-400">Crisp visuals on modern screens</p>
          </div>
          <div className="flex flex-col items-center">
            <Gamepad2 className="w-8 h-8 text-atari-red mb-2" />
            <h3 className="font-display font-bold text-lg uppercase">Wireless Play</h3>
            <p className="text-sm text-gray-400">Includes CX78+ Wireless Gamepad</p>
          </div>
          <div className="flex flex-col items-center">
            <Zap className="w-8 h-8 text-atari-red mb-2" />
            <h3 className="font-display font-bold text-lg uppercase">Dual Compat</h3>
            <p className="text-sm text-gray-400">Plays 2600 & 7800 Carts</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-gray-500">
        <ChevronDown className="w-8 h-8" />
      </div>
    </section>
  );
};