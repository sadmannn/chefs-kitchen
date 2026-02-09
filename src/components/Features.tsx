import React from 'react';
import { FEATURES } from '../constants';
import { Reveal } from './ui/Reveal';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const Features = () => {
  return (
    <section id="experience" className="py-24 bg-olive-950 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <Reveal width="100%" direction="down">
             <span className="text-gold-400 font-sans text-xs tracking-[0.2em] uppercase mb-3 block">Discover</span>
          </Reveal>
          <Reveal width="100%">
             <h2 className="text-4xl md:text-5xl font-serif text-olive-50">Curated Experiences</h2>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 gap-4 md:gap-8">
          {FEATURES.map((feature, index) => (
            <div key={feature.id} className={`${index % 2 !== 0 ? 'md:mt-16' : ''}`}>
               <Reveal width="100%" delay={index * 0.1}>
                 <motion.div 
                    className="group relative overflow-hidden rounded-sm cursor-pointer"
                    whileHover={{ y: -5 }}
                 >
                    <div className="aspect-[16/10] overflow-hidden">
                      <img 
                        src={feature.image} 
                        alt={feature.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-olive-950/20 group-hover:bg-olive-950/0 transition-colors duration-500"></div>
                    </div>
                    
                    <div className="mt-6 flex justify-between items-start border-b border-olive-800 pb-6 group-hover:border-gold-400 transition-colors duration-300">
                       <div>
                          <h3 className="text-2xl font-serif text-olive-100 group-hover:text-gold-400 transition-colors duration-300 mb-2">{feature.title}</h3>
                          <p className="text-olive-400 text-sm tracking-wide font-light">{feature.subtitle}</p>
                       </div>
                       <div className="w-10 h-10 rounded-full border border-olive-700 flex items-center justify-center text-olive-400 group-hover:bg-gold-400 group-hover:text-olive-950 group-hover:border-gold-400 transition-all duration-300">
                          <ArrowUpRight size={18} />
                       </div>
                    </div>
                 </motion.div>
               </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
