import React from 'react';
import { Button } from './Button';

const FeatureCard: React.FC<{ title: string; desc: string; img: string; reverse?: boolean }> = ({ title, desc, img, reverse }) => (
  <div className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 py-16`}>
    <div className="w-full lg:w-1/2 relative group">
      <div className="absolute -inset-4 bg-gradient-to-r from-atari-red to-orange-600 rounded-lg blur-xl opacity-20 group-hover:opacity-40 transition duration-500"></div>
      <div className="relative aspect-video rounded-lg overflow-hidden border border-gray-800 bg-gray-900">
        <img src={img} alt={title} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition duration-500" />
      </div>
    </div>
    <div className="w-full lg:w-1/2 space-y-6">
      <h3 className="text-3xl md:text-5xl font-display font-bold uppercase leading-tight">{title}</h3>
      <p className="text-lg text-gray-300 leading-relaxed">{desc}</p>
      <div className="pt-4">
        <Button variant="outline" size="sm">Learn More</Button>
      </div>
    </div>
  </div>
);

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-atari-black relative">
       {/* Decorative Lines */}
       <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>
       
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-atari-red font-display font-bold uppercase tracking-widest text-sm">Next Gen Retro</span>
          <h2 className="text-4xl md:text-6xl font-display font-bold mt-2 text-white">Authentic Feel. Modern Tech.</h2>
        </div>

        <div className="space-y-12">
          <FeatureCard 
            title="Complete Backward Compatibility"
            desc="The Atari 7800+ is designed to support nearly all original Atari 2600 and 7800 cartridges. Dust off your old collection and experience your childhood favorites exactly as you remember them, but sharper."
            img="https://picsum.photos/seed/atari_compat/800/600"
          />
          <FeatureCard 
            reverse={true}
            title="Wireless Freedom"
            desc="Includes the new CX78+ Wireless Gamepad. Recreated with the original form factor but untethered for modern living rooms. Experience precise control without the cable clutter."
            img="https://picsum.photos/seed/atari_controller/800/600"
          />
          <FeatureCard 
            title="Widescreen Ready"
            desc="Connects effortlessly via HDMI. Choose between 4:3 classic mode or widescreen options. The console handles the upscaling so your games look crisp on 4K displays."
            img="https://picsum.photos/seed/atari_hdmi/800/600"
          />
        </div>
      </div>
    </section>
  );
};