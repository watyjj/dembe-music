
import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Youtube, Facebook, ArrowUpRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#080808] border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-2xl font-syncopate font-bold tracking-tighter text-white mb-6 block">
              DEMBE MUSIC
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Pushing the boundaries of sound through innovative production, mixing, and creative engineering.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-500 hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors"><Youtube size={20} /></a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors"><Facebook size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase text-xs tracking-widest mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/portfolio" className="hover:text-indigo-400 transition-colors">Portfolio</Link></li>
              <li><Link to="/services" className="hover:text-indigo-400 transition-colors">Services</Link></li>
              <li><Link to="/about" className="hover:text-indigo-400 transition-colors">About Us</Link></li>
              <li><Link to="/booking" className="hover:text-indigo-400 transition-colors">Booking</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase text-xs tracking-widest mb-6">Services</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/services" className="hover:text-indigo-400 transition-colors">Music Production</Link></li>
              <li><Link to="/services" className="hover:text-indigo-400 transition-colors">Mixing & Mastering</Link></li>
              <li><Link to="/services" className="hover:text-indigo-400 transition-colors">Sound Design</Link></li>
              <li><Link to="/services" className="hover:text-indigo-400 transition-colors">Vocal Recording</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase text-xs tracking-widest mb-6">Contact</h4>
            <p className="text-gray-400 text-sm mb-4">
              <a href="mailto:mafabialvindembe@gmail.com" className="hover:text-indigo-400 transition-colors">mafabialvindembe@gmail.com</a>
            </p>
            <p className="text-gray-400 text-sm mb-6">
              <a href="tel:+256704158243" className="hover:text-indigo-400 transition-colors">+256 704158243</a>
            </p>
            <Link to="/booking" className="group flex items-center text-sm font-bold text-indigo-400 uppercase tracking-widest">
              Work with us <ArrowUpRight className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={16} />
            </Link>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Dembe Music. All rights reserved.
          </p>
          <div className="flex space-x-6 text-xs text-gray-500">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
