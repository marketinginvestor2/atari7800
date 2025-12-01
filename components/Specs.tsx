import React from 'react';
import { Button } from './Button';

const SpecRow: React.FC<{ label: string; value: string; alt?: boolean }> = ({ label, value, alt }) => (
  <div className={`flex flex-col md:flex-row py-4 px-6 border-b border-gray-800 ${alt ? 'bg-gray-900/30' : ''}`}>
    <span className="w-full md:w-1/3 font-bold text-gray-400 uppercase tracking-wider text-sm">{label}</span>
    <span className="w-full md:w-2/3 text-white font-display text-lg">{value}</span>
  </div>
);

export const Specs: React.FC = () => {
  return (
    <section id="specs" className="py-24 bg-atari-black">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <span className="text-atari-red font-bold tracking-widest uppercase mb-2 block">Technical Specifications</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">Under the Hood</h2>
            <p className="text-gray-400 text-lg mb-8">
              Meticulously engineered to bridge the gap between 1986 and today. 
              We've kept the soul of the machine while upgrading the nervous system.
            </p>
            <div className="relative rounded-xl overflow-hidden shadow-2xl border border-gray-800">
                 <img src="https://picsum.photos/seed/atari_console_close/800/600" alt="Console Detail" className="w-full h-auto" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
                    <p className="text-white font-display font-bold text-xl">Authentic Wood-grain Detail</p>
                 </div>
            </div>
          </div>

          <div className="bg-gray-900/20 border border-gray-800 rounded-lg overflow-hidden">
            <div className="p-6 bg-gray-900 border-b border-gray-800 flex justify-between items-center">
                <h3 className="text-xl font-bold text-white">System Specs</h3>
                <div className="w-3 h-3 rounded-full bg-atari-red shadow-[0_0_10px_#E4002B]"></div>
            </div>
            <div className="flex flex-col">
                <SpecRow label="Video Output" value="HDMI (720p/1080i)" />
                <SpecRow label="Aspect Ratio" value="4:3 (Original) or 16:9 (Widescreen)" alt />
                <SpecRow label="Cartridge Slot" value="7800 & 2600 Compatible" />
                <SpecRow label="Power" value="USB-C (Cable Included)" alt />
                <SpecRow label="Controller" value="CX78+ Wireless Gamepad (Included)" />
                <SpecRow label="Ports" value="2x DB9 Controller Ports (Original Compatible)" alt />
                <SpecRow label="Dimensions" value="10.5 x 8.2 x 3.1 inches" />
                <SpecRow label="In the Box" value="Console, CX78+ Wireless Controller, Crystal Quest Cartridge, HDMI Cable, Power Cable" alt />
            </div>
            <div className="p-8 text-center bg-gray-900/50">
                <Button fullWidth>Buy Now on Amazon</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};