import React from 'react';
import { Button } from './Button';

const AccessoryCard: React.FC<{ title: string; price: string; desc: string; img: string }> = ({ title, price, desc, img }) => (
    <div className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden group hover:border-atari-red transition-all duration-300">
        <div className="aspect-square bg-gray-800 relative overflow-hidden">
             <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        </div>
        <div className="p-6">
            <div className="flex justify-between items-start mb-2">
                <h3 className="font-display font-bold text-xl">{title}</h3>
                <span className="text-atari-red font-bold">{price}</span>
            </div>
            <p className="text-gray-400 text-sm mb-6">{desc}</p>
            <Button variant="outline" size="sm" fullWidth>Check Availability</Button>
        </div>
    </div>
);

export const AccessoriesPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 container mx-auto px-6">
      <div className="max-w-3xl mb-12">
        <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">Essential Gear</h1>
        <p className="text-xl text-gray-400">Expand your gameplay with authentic controllers and cables designed for the 7800+.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AccessoryCard 
            title="CX78+ Wireless Gamepad"
            price="$34.99"
            desc="The standard for 7800 gaming. Two-button layout, recreated with modern wireless tech. 25+ hours of battery life."
            img="https://picsum.photos/seed/cx78/500/500"
        />
        <AccessoryCard 
            title="CX40+ Wireless Joystick"
            price="$34.99"
            desc="The icon. The legend. The classic 1-button joystick, now wireless. Perfect for 2600 classics."
            img="https://picsum.photos/seed/cx40/500/500"
        />
         <AccessoryCard 
            title="CX30+ Paddle Bundle"
            price="$39.99"
            desc="Essential for Breakout and Warlords. Includes two paddle controllers and a 4-in-1 game cartridge."
            img="https://picsum.photos/seed/paddles/500/500"
        />
      </div>
    </div>
  );
};