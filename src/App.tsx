import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutChef from './components/AboutChef';
import Features from './components/Features';
import MenuPreview from './components/MenuPreview';
import Reservation from './components/Reservation';
import Footer from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);

  // Simple loading effect to ensure fonts/styles load before display
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-full bg-olive-950 flex flex-col items-center justify-center text-olive-50 z-50">
        <div className="font-serif text-3xl animate-pulse tracking-widest">CHEF'S KITCHEN</div>
        <div className="mt-4 w-24 h-[1px] bg-gold-400"></div>
      </div>
    );
  }

  return (
    <div className="bg-olive-950 min-h-screen text-olive-50 selection:bg-gold-400 selection:text-olive-950">
      <Navbar />
      <main>
        <Hero />
        <AboutChef />
        <Features />
        <MenuPreview />
        <Reservation />
      </main>
      <Footer />
    </div>
  );
}

export default App;
