import React from 'react';
import { Reveal } from './ui/Reveal';
import { CHEF_NAME } from '../constants';
import { Award, Star, Utensils } from 'lucide-react';

const AboutChef = () => {
  return (
    <section id="about" className="py-24 bg-olive-900 text-olive-50 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        
        {/* Left: Text Content */}
        <div className="order-2 md:order-1 relative z-10">
           <Reveal>
             <span className="text-gold-400 font-sans text-xs tracking-[0.2em] uppercase mb-4 block">The Founder</span>
           </Reveal>
           <Reveal>
             <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
               Meet Chef <br />
               <span className="text-olive-300 italic">{CHEF_NAME}</span>
             </h2>
           </Reveal>
           <Reveal delay={0.3}>
             <p className="text-olive-200 text-lg leading-relaxed mb-6 font-light">
               With over two decades of culinary excellence, Shampa Rahman has redefined the gastronomy scene in Rangpur. Her philosophy marries traditional Bengali flavors with contemporary French techniques, creating a dining experience that is both nostalgic and avant-garde.
             </p>
           </Reveal>
           <Reveal delay={0.4}>
             <p className="text-olive-200 text-lg leading-relaxed mb-10 font-light">
               "Cooking is not just about ingredients; it is about the story they tell when they come together. At Chef's Kitchen, we tell the story of our heritage through the lens of modern innovation."
             </p>
           </Reveal>
           
           <Reveal delay={0.5}>
             <div className="grid grid-cols-3 gap-8 border-t border-olive-800 pt-8">
                <div className="flex flex-col gap-2">
                  <Award className="text-gold-400 mb-2" size={24} />
                  <span className="text-2xl font-serif">3</span>
                  <span className="text-xs uppercase tracking-widest text-olive-400">Michelin Stars</span>
                </div>
                <div className="flex flex-col gap-2">
                  <Utensils className="text-gold-400 mb-2" size={24} />
                  <span className="text-2xl font-serif">20+</span>
                  <span className="text-xs uppercase tracking-widest text-olive-400">Years Exp.</span>
                </div>
                <div className="flex flex-col gap-2">
                  <Star className="text-gold-400 mb-2" size={24} />
                  <span className="text-2xl font-serif">Top 50</span>
                  <span className="text-xs uppercase tracking-widest text-olive-400">Asia's Best</span>
                </div>
             </div>
           </Reveal>
           
           <Reveal delay={0.6}>
             <div className="mt-12">
               {/* Replaced broken image with font-based signature */}
               <h3 className="font-script text-5xl text-gold-400 opacity-80 -rotate-3 select-none">{CHEF_NAME}</h3>
             </div>
           </Reveal>
        </div>

        {/* Right: Image Composition */}
        <div className="order-1 md:order-2 relative">
           <Reveal width="100%" direction="left">
             <div className="relative">
                {/* Main Chef Image */}
                <div className="relative z-20 overflow-hidden rounded-t-[200px] rounded-b-lg aspect-[3/4] shadow-2xl">
                   <img 
                     src="https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?q=80&w=800&auto=format&fit=crop" 
                     alt={CHEF_NAME}
                     className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-olive-950/80 to-transparent"></div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -bottom-10 -left-10 w-40 h-40 border border-gold-400/30 rounded-full z-10 hidden md:block animate-pulse"></div>
                <div className="absolute top-10 -right-10 w-full h-full border border-olive-700 rounded-t-[200px] rounded-b-lg -z-10 hidden md:block"></div>
             </div>
           </Reveal>
        </div>

      </div>
    </section>
  );
};

export default AboutChef;