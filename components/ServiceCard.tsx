
import React from 'react';
import { motion } from 'framer-motion';
import { Music, Mic2, Layers, Disc, Radio, SlidersHorizontal, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Service } from '../types';

const iconMap: Record<string, any> = {
  Music,
  SlidersHorizontal,
  Mic2,
  Disc,
  Radio
};

const ServiceCard: React.FC<{ service: Service; index: number }> = ({ service, index }) => {
  const Icon = iconMap[service.icon] || Music;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-indigo-600/10 hover:border-indigo-500/50 transition-all duration-500 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
        <Icon size={120} />
      </div>

      <div className="relative z-10">
        <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center text-indigo-400 mb-6 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-300">
          <Icon size={24} />
        </div>
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors">
          {service.title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          {service.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500">
            For: {service.target}
          </span>
          <Link to="/booking" className="text-white hover:text-indigo-400 transition-colors">
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
