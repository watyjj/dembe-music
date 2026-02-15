
import React from 'react';
import { Music, Mic2, Layers, Disc, Radio, SlidersHorizontal } from 'lucide-react';
import { Track, Service, Testimonial } from './types';

export const TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Nights',
    artist: 'Luna Ray',
    role: 'Produced, Mixed & Mastered',
    genre: 'Synthwave',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    coverArt: 'https://picsum.photos/seed/track1/400/400'
  },
  {
    id: '2',
    title: 'Street Echoes',
    artist: 'The Collective',
    role: 'Mixed & Mastered',
    genre: 'Hip-Hop',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    coverArt: 'https://picsum.photos/seed/track2/400/400'
  },
  {
    id: '3',
    title: 'Ethereal Planes',
    artist: 'Dembe',
    role: 'Production & Sound Design',
    genre: 'Ambient',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    coverArt: 'https://picsum.photos/seed/track3/400/400'
  },
  {
    id: '4',
    title: 'Midnight Drive',
    artist: 'K-Soul',
    role: 'Produced & Vocal Engineering',
    genre: 'R&B',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    coverArt: 'https://picsum.photos/seed/track4/400/400'
  }
];

export const SERVICES: Service[] = [
  {
    id: 'mix',
    title: 'Audio Mixing',
    description: 'Professional mixing that brings clarity and depth to your tracks. We ensure every element sits perfectly in the mix with industry-standard techniques and equipment.',
    target: 'Independent Artists & Labels',
    icon: 'SlidersHorizontal',
    price: '$150 USD'
  },
  {
    id: 'master',
    title: 'Mastering',
    description: 'Final polish and optimization for all platforms. Industry-standard sonic clarity and depth to ensure your tracks sound professional on every system.',
    target: 'Independent Artists & Labels',
    icon: 'Disc',
    price: '$100 USD'
  },
  {
    id: 'vocal',
    title: 'Professional Vocal Recording',
    description: 'Pristine vocal capture in a treated environment using world-class preamps and microphones. Professional engineering for stunning vocal performances.',
    target: 'Singers, Rappers & Voice Actors',
    icon: 'Mic2',
    price: '$100 USD'
  },
  {
    id: 'beat',
    title: 'Beat Making',
    description: 'Custom beats tailored to your style and vision. Browse our extensive catalog of exclusive and non-exclusive beats for various genres.',
    target: 'Content Creators & Rappers',
    icon: 'Music',
    price: '$300 USD'
  },
  {
    id: 'upgrade',
    title: 'Project Upgrading',
    description: 'Take your existing project to the next level. We enhance, refine, and elevate your music with professional mixing, mastering, or additional production elements.',
    target: 'Artists with Existing Tracks',
    icon: 'Layers',
    price: '$170 USD'
  },
  {
    id: 'sound',
    title: 'Sound Design & Soundtracks for Movies',
    description: 'Custom soundscapes, cinematic scores, and audio branding for films, commercials, and multimedia projects. Professional sound design that enhances visual storytelling.',
    target: 'Brands & Filmmakers',
    icon: 'Radio',
    price: '$2000 USD'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Jenkins',
    project: 'Lead Singer, The Void',
    content: "Working with Dembe changed my perspective on sound. The attention to detail in the mix is simply unparalleled.",
    avatar: 'https://picsum.photos/seed/avatar1/100/100'
  },
  {
    id: 't2',
    name: 'Marcus Thorne',
    project: 'Creative Director, Visionary Media',
    content: "We needed a cinematic score for our latest campaign. Dembe delivered something that perfectly captured the brand's essence.",
    avatar: 'https://picsum.photos/seed/avatar2/100/100'
  }
];
