
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import Services from './pages/Services';
import About from './pages/About';
import Booking from './pages/Booking';
import MobilePlayer from './components/MobilePlayer';
import { Track } from './types';
import { TRACKS } from './constants';

const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

const AnimatedRoutes = () => {
  const location = useLocation();
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayTrack = (track: Track) => {
    if (currentTrack?.id === track.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-20">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageTransition><Home onPlayTrack={handlePlayTrack} currentTrackId={currentTrack?.id} isPlaying={isPlaying} /></PageTransition>} />
            <Route path="/portfolio" element={<PageTransition><Portfolio onPlayTrack={handlePlayTrack} currentTrackId={currentTrack?.id} isPlaying={isPlaying} /></PageTransition>} />
            <Route path="/services" element={<PageTransition><Services /></PageTransition>} />
            <Route path="/about" element={<PageTransition><About /></PageTransition>} />
            <Route path="/booking" element={<PageTransition><Booking /></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
      
      {/* Global Player for persistent listening */}
      <AnimatePresence>
        {currentTrack && (
          <MobilePlayer 
            track={currentTrack} 
            isPlaying={isPlaying} 
            onToggle={() => setIsPlaying(!isPlaying)} 
            onClose={() => {
              setCurrentTrack(null);
              setIsPlaying(false);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AnimatedRoutes />
    </Router>
  );
};

export default App;
