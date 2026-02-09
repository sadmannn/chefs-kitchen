import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Reveal } from './ui/Reveal';
import { RESTAURANT_NAME } from '../constants';

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} id="hero" className="relative h-screen w-full overflow-hidden flex flex-col justify-center items-center">
      
      {/* Parallax Background Image */}
      <motion.div 
        style={{ y: backgroundY, opacity }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-olive-950/60 z-10 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-olive-950 via-transparent to-olive-950/30 z-10"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-soft-light z-20"></div>
        
        <img 
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2400&auto=format&fit=crop" 
          alt="Restaurant Interior" 
          className="w-full h-full object-cover scale-105"
        />
      </motion.div>

      {/* Content */}
      <motion.div 
        style={{ y: textY }}
        className="max-w-7xl w-full mx-auto px-6 relative z-30 text-center"
      >
        <div className="mb-8">
          <Reveal width="100%" direction="down">
             <h2 className="text-gold-400 font-script text-3xl md:text-5xl mb-6">Welcome to</h2>
          </Reveal>
          <Reveal width="100%">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif text-olive-50 tracking-tighter leading-none drop-shadow-2xl">
              {RESTAURANT_NAME}
            </h1>
          </Reveal>
          <Reveal width="100%" delay={0.4}>
             <div className="flex flex-col items-center mt-8">
               <div className="h-[1px] w-24 bg-gold-400 mb-6"></div>
               <p className="text-olive-100 max-w-lg mx-auto font-sans tracking-widest text-sm md:text-base uppercase font-light drop-shadow-md">
                 An exquisite dining experience in the heart of Rangpur
               </p>
             </div>
          </Reveal>
        </div>
      </motion.div>
      
      {/* Smooth transition gradient to next section */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-olive-950 to-transparent z-20 pointer-events-none"></div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-30"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-olive-200">Scroll</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-gold-400 to-transparent"></div>
      </motion.div>

    </section>
  );
};

export default Hero;