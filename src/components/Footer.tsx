import React from 'react';
import { ADDRESS, RESTAURANT_NAME } from '../constants';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-olive-950 border-t border-olive-900 text-olive-300 py-16 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
        
        <div className="md:col-span-2">
          <h2 className="text-3xl font-serif text-olive-50 mb-6">{RESTAURANT_NAME}</h2>
          <p className="max-w-sm font-light text-olive-400 mb-8">
            Dedicated to the art & science of contemporary cuisine. Designed for modern restaurateurs and food enthusiasts in Rangpur.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-olive-400 hover:text-gold-400 transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-olive-400 hover:text-gold-400 transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-olive-400 hover:text-gold-400 transition-colors"><Twitter size={20} /></a>
          </div>
        </div>

        <div>
          <h3 className="text-gold-400 uppercase tracking-widest text-xs font-bold mb-6">Contact</h3>
          <ul className="space-y-4 text-sm font-light">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-1 flex-shrink-0 text-olive-500" />
              <span>{ADDRESS}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="flex-shrink-0 text-olive-500" />
              <span>+880 1712 345 678</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="flex-shrink-0 text-olive-500" />
              <span>reservations@chefskitchen.com</span>
            </li>
          </ul>
        </div>

        <div>
           <h3 className="text-gold-400 uppercase tracking-widest text-xs font-bold mb-6">Hours</h3>
           <ul className="space-y-2 text-sm font-light">
             <li className="flex justify-between">
               <span>Mon - Thu</span>
               <span className="text-olive-100">5:00 PM - 10:00 PM</span>
             </li>
             <li className="flex justify-between">
               <span>Fri - Sat</span>
               <span className="text-olive-100">4:00 PM - 11:00 PM</span>
             </li>
             <li className="flex justify-between">
               <span>Sunday</span>
               <span className="text-olive-100">4:00 PM - 10:00 PM</span>
             </li>
           </ul>
        </div>

      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-olive-900 text-center text-xs text-olive-600">
        <p>&copy; {new Date().getFullYear()} {RESTAURANT_NAME}. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
