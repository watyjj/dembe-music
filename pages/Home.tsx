
import React from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, ArrowRight, Music, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import { SERVICES, TRACKS, TESTIMONIALS } from '../constants';
import { Track } from '../types';

interface HomeProps {
  onPlayTrack: (track: Track) => void;
  currentTrackId?: string;
  isPlaying: boolean;
}

const Home: React.FC<HomeProps> = ({ onPlayTrack, currentTrackId, isPlaying }) => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-6 overflow-hidden">
        {/* Cinematic Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black z-10" />
          <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.4 }}
            transition={{ duration: 2 }}
            className="w-full h-full"
          >
            <img 
              src="https://picsum.photos/seed/studio-vibe/1920/1080" 
              className="w-full h-full object-cover filter brightness-50 grayscale"
              alt="Studio background"
            />
          </motion.div>
          {/* Animated Glows */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 blur-[120px] rounded-full animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 blur-[120px] rounded-full animate-pulse delay-1000" />
        </div>

        <div className="relative z-20 max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-8xl font-syncopate font-bold tracking-tighter text-white mb-6 uppercase">
              Dembe <span className="text-indigo-500">Music</span>
            </h1>
            <p className="text-lg md:text-2xl text-gray-300 font-light tracking-wide mb-10 max-w-2xl mx-auto leading-relaxed">
              Professional Music Production, Sound Design & Acoustic Engineering for the next generation of sound.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/portfolio" className="group w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-full transition-all flex items-center justify-center gap-2">
                Listen to Our Work <Play size={18} fill="currentColor" />
              </Link>
              <Link to="/booking" className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/10 backdrop-blur-sm text-white font-bold rounded-full transition-all">
                Book a Session
              </Link>
            </div>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-40"
        >
          <span className="text-[10px] uppercase tracking-widest font-bold mb-2">Explore</span>
          <div className="w-px h-12 bg-white/30" />
        </motion.div>
      </section>

      {/* Services Preview */}
      <section className="py-32 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <SectionHeading title="Our Services" subtitle="Expertise" />
            <Link to="/services" className="text-indigo-400 font-bold uppercase tracking-widest text-sm flex items-center group mb-4">
              View All Services <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" size={18} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.slice(0, 3).map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Tracks */}
      <section className="py-32 px-6 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="Featured Tracks" subtitle="Portfolio" centered />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
            {TRACKS.slice(0, 4).map((track, idx) => (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-6 p-4 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-colors group"
              >
                <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={track.coverArt} alt={track.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <button 
                    onClick={() => onPlayTrack(track)}
                    className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    {/* Fixed: Added Pause icon import in the header */}
                    {currentTrackId === track.id && isPlaying ? <Pause size={32} className="text-white" /> : <Play size={32} className="text-white fill-current" />}
                  </button>
                </div>
                <div className="flex-grow">
                  <h4 className="text-lg font-bold text-white mb-1">{track.title}</h4>
                  <p className="text-gray-400 text-sm mb-2">{track.artist}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-2 py-0.5 bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 rounded uppercase font-bold tracking-widest">
                      {track.genre}
                    </span>
                    <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">
                      {track.role}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/portfolio" className="inline-flex items-center gap-2 text-indigo-400 font-bold uppercase tracking-widest text-sm group">
              Full Portfolio <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-32 px-6 bg-black relative">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20">
          <div className="w-full md:w-1/2 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative z-10 aspect-square rounded-2xl overflow-hidden"
            >
              <img src="https://picsum.photos/seed/producer/800/800" alt="Producer" className="w-full h-full object-cover grayscale" />
            </motion.div>
            <div className="absolute -top-10 -left-10 w-full h-full border-2 border-indigo-600/20 rounded-2xl -z-0" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-indigo-600 flex items-center justify-center rounded-2xl shadow-2xl z-20">
              <span className="text-white font-syncopate font-bold text-4xl">10+</span>
            </div>
          </div>
          
          <div className="w-full md:w-1/2">
            <SectionHeading title="Sonic Vision" subtitle="Our Philosophy" />
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Dembe Music isn't just a studio; it's a creative hub where technical precision meets artistic raw emotion. We believe every sound has a story, and our mission is to tell it with clarity and impact.
            </p>
            <ul className="space-y-4 mb-10">
              {['State-of-the-art Hybrid Gear', 'Uncompromising Quality Standards', 'Collaborative Creative Process'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-white font-medium">
                  <CheckCircle2 size={20} className="text-indigo-500" />
                  {item}
                </li>
              ))}
            </ul>
            <Link to="/about" className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-indigo-400 hover:text-white transition-all">
              Learn Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-6 bg-[#080808]">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="Client Voices" subtitle="Feedback" centered />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-10 bg-white/5 rounded-3xl relative"
              >
                <div className="absolute top-0 right-0 p-8 text-indigo-500 opacity-20">
                  <Music size={60} />
                </div>
                <p className="text-xl text-gray-300 italic mb-8 relative z-10">"{t.content}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h5 className="text-white font-bold">{t.name}</h5>
                    <p className="text-indigo-400 text-xs font-bold uppercase tracking-widest">{t.project}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 bg-indigo-600 overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-syncopate font-bold text-white mb-8 uppercase tracking-tighter">
            Ready to define your sound?
          </h2>
          <p className="text-indigo-100 text-xl mb-12 max-w-2xl mx-auto">
            Let's build something unforgettable. Book your first session today and get 15% off mixing.
          </p>
          <Link to="/booking" className="inline-block px-10 py-5 bg-white text-indigo-600 font-bold rounded-full text-lg shadow-2xl hover:scale-105 transition-transform">
            Get Started Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
