import React from 'react';

const GameCartridge: React.FC<{ name: string; system: '2600' | '7800' }> = ({ name, system }) => (
  <div className="bg-gray-900 border border-gray-800 p-6 rounded-md hover:border-atari-red transition-colors group">
    <div className="aspect-[3/4] bg-gray-800 mb-4 rounded relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-gray-600 font-display font-bold text-2xl group-hover:text-atari-red transition-colors">
            {system}
        </div>
        <img src={`https://picsum.photos/seed/${name}/300/400`} alt={name} className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50" />
    </div>
    <h4 className="font-display font-bold text-xl mb-1">{name}</h4>
    <span className={`text-xs px-2 py-1 rounded font-bold ${system === '2600' ? 'bg-orange-900 text-orange-200' : 'bg-blue-900 text-blue-200'}`}>
        Atari {system}
    </span>
  </div>
);

export const Compatibility: React.FC = () => {
  return (
    <section id="compatibility" className="py-24 bg-gradient-to-b from-gray-900 to-atari-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Plays Your Legacy.</h2>
            <p className="text-gray-400 text-lg">
                Not just for show. The 7800+ is built to run the classics. From Space Invaders to Food Fight, 
                compatibility is our priority.
            </p>
          </div>
          <div className="mt-6 md:mt-0">
             <button className="text-atari-red font-bold uppercase tracking-widest border-b border-atari-red hover:text-white hover:border-white transition-colors pb-1">View Compatibility List</button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <GameCartridge name="Bentley Bear" system="7800" />
            <GameCartridge name="Adventure" system="2600" />
            <GameCartridge name="Yars' Revenge" system="2600" />
            <GameCartridge name="Food Fight" system="7800" />
        </div>
        
        <div className="mt-12 bg-gray-800/50 p-8 rounded-lg border border-gray-700 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
                <h4 className="text-2xl font-display font-bold text-white mb-2">Bundle Includes Crystal Quest</h4>
                <p className="text-gray-400">Every console comes with a new cartridge of Crystal Quest to get you started immediately.</p>
            </div>
            <div className="flex-shrink-0">
                <span className="inline-block px-6 py-3 border-2 border-white/20 rounded font-display font-bold text-xl">INCLUDED</span>
            </div>
        </div>
      </div>
    </section>
  );
};