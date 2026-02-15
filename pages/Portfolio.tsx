
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Search, Filter } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { TRACKS } from '../constants';
import { Track } from '../types';

interface PortfolioProps {
  onPlayTrack: (track: Track) => void;
  currentTrackId?: string;
  isPlaying: boolean;
}

const Portfolio: React.FC<PortfolioProps> = ({ onPlayTrack, currentTrackId, isPlaying }) => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const genres = ['All', ...new Set(TRACKS.map(t => t.genre))];

  const filteredTracks = TRACKS.filter(track => {
    const matchesFilter = filter === 'All' || track.genre === filter;
    const matchesSearch = track.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         track.artist.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading title="The Discography" subtitle="Portfolio" />

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {genres.map(genre => (
              <button
                key={genre}
                onClick={() => setFilter(genre)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${filter === genre ? 'bg-indigo-600 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
              >
                {genre}
              </button>
            ))}
          </div>
          
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input
              type="text"
              placeholder="Search by track or artist..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-12 pr-6 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
        </div>

        {/* Track Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredTracks.map((track, idx) => (
              <motion.div
                key={track.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-indigo-500/50 transition-all duration-500"
              >
                <div className="aspect-square overflow-hidden relative">
                  <img src={track.coverArt} alt={track.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => onPlayTrack(track)}
                      className="w-16 h-16 rounded-full bg-indigo-600 flex items-center justify-center text-white transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 shadow-2xl"
                    >
                      {currentTrackId === track.id && isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
                    </button>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-black/80 backdrop-blur-md text-white text-[10px] px-3 py-1 rounded-full uppercase font-bold tracking-widest border border-white/10">
                      {track.genre}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-indigo-400 transition-colors truncate">
                    {track.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 truncate">{track.artist}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">
                      Role: {track.role}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredTracks.length === 0 && (
          <div className="text-center py-40">
            <Filter size={48} className="mx-auto text-gray-700 mb-6" />
            <h3 className="text-xl font-bold text-gray-500 uppercase tracking-widest">No tracks found</h3>
            <p className="text-gray-600 mt-2">Try adjusting your filters or search query.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Portfolio;
