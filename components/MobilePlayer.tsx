
import React from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, X, Music } from 'lucide-react';
import { Track } from '../types';
import AudioVisualizer from './AudioVisualizer';

interface MobilePlayerProps {
  track: Track;
  isPlaying: boolean;
  onToggle: () => void;
  onClose: () => void;
}

const MobilePlayer: React.FC<MobilePlayerProps> = ({ track, isPlaying, onToggle, onClose }) => {
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      className="fixed bottom-6 left-6 right-6 z-[60] bg-black/90 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-4 flex flex-col md:flex-row items-center gap-4 max-w-4xl mx-auto"
    >
      <div className="flex items-center w-full md:w-auto gap-4">
        <div className="w-12 h-12 rounded-lg overflow-hidden bg-indigo-500 flex-shrink-0">
          <img src={track.coverArt} alt={track.title} className="w-full h-full object-cover" />
        </div>
        <div className="flex-grow min-w-0">
          <h4 className="text-white font-bold text-sm truncate">{track.title}</h4>
          <p className="text-gray-400 text-xs truncate">{track.artist}</p>
        </div>
        <button
          onClick={onToggle}
          className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black hover:bg-indigo-400 transition-colors"
        >
          {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-0.5" />}
        </button>
      </div>

      <div className="hidden md:block flex-grow px-4">
        <AudioVisualizer url={track.url} isPlaying={isPlaying} />
      </div>

      <div className="flex items-center gap-4 ml-auto">
        <span className="hidden md:inline-block text-[10px] font-bold text-indigo-400 uppercase tracking-widest whitespace-nowrap">
          {track.role}
        </span>
        <button onClick={onClose} className="text-gray-500 hover:text-white">
          <X size={20} />
        </button>
      </div>
    </motion.div>
  );
};

export default MobilePlayer;
