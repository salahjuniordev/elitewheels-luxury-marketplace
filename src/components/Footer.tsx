import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 sm:px-12 glass-panel border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-sm transform rotate-45 flex items-center justify-center">
              <div className="w-4 h-4 bg-white transform -rotate-45"></div>
            </div>
            <span className="text-xl font-bold tracking-tighter text-white">
              ELITE<span className="text-blue-500">WHEELS</span>
            </span>
          </Link>
          
          <div className="flex flex-wrap justify-center gap-8 text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold">
            <span className="hover:text-blue-500 transition-colors cursor-default">Yaoundé</span>
            <span className="hover:text-blue-500 transition-colors cursor-default">Douala</span>
            <span className="hover:text-blue-500 transition-colors cursor-default">Buea</span>
          </div>

          <div className="flex gap-6">
            {[Instagram, Twitter, Youtube].map((Icon, idx) => (
              <a key={idx} href="#" className="text-gray-500 hover:text-white transition-colors">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 text-[10px] text-gray-600 uppercase tracking-widest font-medium gap-4">
          <div>&copy; {year} ELITEWHEELS AUTOMOTIVE. ALL RIGHTS RESERVED.</div>
          <div className="flex gap-8">
            <Link to="#" className="hover:text-white transition-colors">Instagram</Link>
            <Link to="#" className="hover:text-white transition-colors">Twitter</Link>
            <Link to="#" className="hover:text-white transition-colors">LinkedIn</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
