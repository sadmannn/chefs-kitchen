import React from 'react';
import { MENU_PREVIEW } from '../constants';
import { Reveal } from './ui/Reveal';

const MenuPreview = () => {
  return (
    <section id="menu" className="py-24 bg-olive-900/50 px-6 relative">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-16">
           <Reveal width="100%">
             <h2 className="text-5xl md:text-7xl font-script text-gold-400/80 mb-4">Taste</h2>
           </Reveal>
           <Reveal width="100%">
             <h3 className="text-3xl md:text-4xl font-serif text-olive-50 uppercase tracking-widest">Seasonal Specialties</h3>
           </Reveal>
        </div>

        <div className="space-y-12">
           {MENU_PREVIEW.map((item, index) => (
             <div key={item.id} className="w-full">
               <Reveal width="100%" delay={index * 0.1}>
                 <div className="group flex flex-col md:flex-row items-center gap-8 p-6 hover:bg-olive-800/30 rounded-lg transition-colors duration-300">
                    <div className="w-full md:w-32 h-32 flex-shrink-0 overflow-hidden rounded-full border-2 border-olive-800 group-hover:border-gold-400 transition-colors duration-300">
                       <img 
                         src={item.image} 
                         alt={item.name} 
                         className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                       />
                    </div>
                    <div className="flex-grow text-center md:text-left">
                       <div className="flex flex-col md:flex-row justify-between items-baseline mb-2">
                          <h4 className="text-xl font-serif text-olive-50 group-hover:text-gold-400 transition-colors">{item.name}</h4>
                          <div className="hidden md:block h-[1px] bg-olive-700 flex-grow mx-4 opacity-30"></div>
                          <span className="text-gold-400 font-serif text-lg">{item.price}</span>
                       </div>
                       <p className="text-olive-300 font-light text-sm md:text-base">{item.description}</p>
                    </div>
                 </div>
               </Reveal>
             </div>
           ))}
        </div>
        
        <div className="mt-16 text-center">
           <Reveal width="100%">
             <a href="#" className="inline-block px-8 py-3 border border-olive-500 text-olive-200 hover:text-olive-950 hover:bg-gold-400 hover:border-gold-400 transition-all duration-300 uppercase text-xs tracking-[0.2em]">
               View Full Menu
             </a>
           </Reveal>
        </div>

      </div>
    </section>
  );
};

export default MenuPreview;