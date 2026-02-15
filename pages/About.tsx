
import React from 'react';
import { motion } from 'framer-motion';
import { Music, Award, Headphones, Mic2, Monitor, Cpu } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const About: React.FC = () => {
  return (
    <div className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading title="Sonic Architects" subtitle="The Studio" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mt-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="text-3xl font-syncopate font-bold text-white uppercase leading-tight">
              Founded on the belief that <span className="text-indigo-500">audio</span> is an experience.
            </h3>
            <p className="text-gray-400 text-lg leading-relaxed">
              Established in 2017, Dembe Music began as a boutique production house in Uganda. Over the years, we've evolved into a global sonic partner for artists, filmmakers, and brands who refuse to settle for the ordinary.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              Our philosophy is simple: technology should serve the emotion. Whether we're using a vintage analog compressor or the latest AI-driven spatial audio tools, the goal is always to move the listener.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mt-12">
              <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                <Award className="text-indigo-500 mb-4" size={32} />
                <h4 className="text-white font-bold mb-2">500+ Projects</h4>
                <p className="text-gray-500 text-xs uppercase font-bold tracking-widest">Delivered successfully</p>
              </div>
              <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                <Music className="text-indigo-500 mb-4" size={32} />
                <h4 className="text-white font-bold mb-2">Multi-Genre</h4>
                <p className="text-gray-500 text-xs uppercase font-bold tracking-widest">Expertise & flexibility</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img src="https://picsum.photos/seed/about-studio/1000/1200" alt="Studio Setup" className="rounded-3xl shadow-2xl grayscale" />
            <div className="absolute -bottom-10 -left-10 p-8 bg-indigo-600 rounded-3xl hidden md:block max-w-xs shadow-2xl">
              <p className="text-white font-bold italic">"Sound is the most powerful tool for storytelling. We just help you unlock it."</p>
              <p className="text-indigo-200 text-xs font-bold uppercase tracking-widest mt-4">— Dembe, Founder</p>
            </div>
          </motion.div>
        </div>

        {/* Gear Section */}
        <section className="mt-40">
          <SectionHeading title="The Arsenal" subtitle="Gear & Tools" centered />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            {[
              { icon: Mic2, name: 'Microphones', items: 'Neumann, Shure, AKG' },
              { icon: Headphones, name: 'Monitoring', items: 'Genelec, Yamaha, Audeze' },
              { icon: Cpu, name: 'Hardware', items: 'Neve, Universal Audio' },
              { icon: Monitor, name: 'Software', items: 'Pro Tools, Ableton, Logic' }
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="p-8 bg-white/5 border border-white/10 rounded-3xl text-center group"
              >
                <div className="w-16 h-16 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                  <item.icon size={28} />
                </div>
                <h4 className="text-white font-bold mb-2">{item.name}</h4>
                <p className="text-gray-500 text-sm font-medium">{item.items}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Producer Profile */}
        <section className="mt-40 bg-gradient-to-r from-indigo-900/20 to-transparent p-12 md:p-24 rounded-[3rem] border border-white/10">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-indigo-500/30 flex-shrink-0">
              <img src="https://picsum.photos/seed/dembe-face/600/600" alt="Dembe" className="w-full h-full object-cover grayscale" />
            </div>
            <div>
              <span className="text-indigo-400 font-bold uppercase text-xs tracking-widest mb-4 block">Meet the lead</span>
              <h3 className="text-4xl font-syncopate font-bold text-white mb-6 uppercase">Dembe</h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                With over 8 years of experience in the industry, Dembe has worked with everything from underground rap icons to major film studios. His unique approach combines deep technical knowledge with an intuitive sense for melody and rhythm.
              </p>
              <div className="flex gap-4">
                 {/* Social placeholders */}
                 <div className="w-8 h-8 rounded-full bg-white/10" />
                 <div className="w-8 h-8 rounded-full bg-white/10" />
                 <div className="w-8 h-8 rounded-full bg-white/10" />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
