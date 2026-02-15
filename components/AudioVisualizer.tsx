
import React, { useEffect, useRef } from 'react';
import WaveSurfer from 'https://unpkg.com/wavesurfer.js@7/dist/wavesurfer.esm.js';

interface AudioVisualizerProps {
  url: string;
  isPlaying: boolean;
  onFinished?: () => void;
}

const AudioVisualizer: React.FC<AudioVisualizerProps> = ({ url, isPlaying, onFinished }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const waveSurferRef = useRef<any>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const wavesurfer = WaveSurfer.create({
      container: containerRef.current,
      waveColor: '#4f46e5',
      progressColor: '#818cf8',
      cursorColor: '#ffffff',
      cursorWidth: 2,
      barWidth: 2,
      barGap: 3,
      barRadius: 3,
      height: 60,
      normalize: true,
      hideScrollbar: true,
    });

    wavesurfer.load(url);
    waveSurferRef.current = wavesurfer;

    wavesurfer.on('finish', () => {
      if (onFinished) onFinished();
    });

    return () => {
      wavesurfer.destroy();
    };
  }, [url]);

  useEffect(() => {
    if (waveSurferRef.current) {
      if (isPlaying) {
        waveSurferRef.current.play();
      } else {
        waveSurferRef.current.pause();
      }
    }
  }, [isPlaying]);

  return <div ref={containerRef} className="w-full" />;
};

export default AudioVisualizer;
