import React from 'react';
import { Reveal } from './ui/Reveal';

const Reservation = () => {
  return (
    <section id="reservation" className="py-24 relative bg-olive-950 overflow-hidden">
      {/* Background Image Parallax effect could go here, simplified with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1550966871-3ed3c47e2ce2?q=80&w=2000&auto=format&fit=crop" 
          alt="Table setting" 
          className="w-full h-full object-cover opacity-20 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-olive-950 via-olive-950/80 to-olive-950"></div>
      </div>

      <div className="max-w-3xl mx-auto px-6 relative z-10 text-center">
        <Reveal width="100%">
          <h2 className="text-4xl md:text-5xl font-serif text-olive-50 mb-6">Secure Your Table</h2>
        </Reveal>
        <Reveal width="100%" delay={0.2}>
          <p className="text-olive-300 mb-12 font-light">
            We invite you to experience the finest dining in Rangpur. <br className="hidden md:block"/>
            For parties larger than 8, please contact us directly.
          </p>
        </Reveal>

        <Reveal width="100%" delay={0.3}>
          <form className="bg-olive-900/40 backdrop-blur-sm p-8 md:p-12 border border-olive-800 rounded-lg shadow-2xl" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="text-left">
                <label className="block text-xs uppercase tracking-widest text-olive-400 mb-2">Date</label>
                <input type="date" className="w-full bg-olive-950/50 border border-olive-800 text-olive-100 p-3 focus:border-gold-400 outline-none transition-colors rounded-sm" />
              </div>
              <div className="text-left">
                 <label className="block text-xs uppercase tracking-widest text-olive-400 mb-2">Time</label>
                 <select className="w-full bg-olive-950/50 border border-olive-800 text-olive-100 p-3 focus:border-gold-400 outline-none transition-colors rounded-sm">
                   <option>6:00 PM</option>
                   <option>7:00 PM</option>
                   <option>8:00 PM</option>
                   <option>9:00 PM</option>
                 </select>
              </div>
              <div className="text-left">
                 <label className="block text-xs uppercase tracking-widest text-olive-400 mb-2">Guests</label>
                 <select className="w-full bg-olive-950/50 border border-olive-800 text-olive-100 p-3 focus:border-gold-400 outline-none transition-colors rounded-sm">
                   <option>2 People</option>
                   <option>3 People</option>
                   <option>4 People</option>
                   <option>5+ People</option>
                 </select>
              </div>
              <div className="text-left">
                 <label className="block text-xs uppercase tracking-widest text-olive-400 mb-2">Name</label>
                 <input type="text" placeholder="Your Full Name" className="w-full bg-olive-950/50 border border-olive-800 text-olive-100 p-3 focus:border-gold-400 outline-none transition-colors rounded-sm placeholder:text-olive-700" />
              </div>
            </div>
            
            <button className="w-full bg-gold-400 text-olive-950 font-serif font-bold text-lg py-4 hover:bg-olive-50 transition-colors duration-300">
              Check Availability
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
};

export default Reservation;
