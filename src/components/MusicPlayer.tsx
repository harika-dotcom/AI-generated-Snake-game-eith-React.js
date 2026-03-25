import React, { useState, useRef, useEffect } from 'react';

const TRACKS = [
  { id: 1, title: "ERR_01: CORRUPTION", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: 2, title: "ERR_02: DATA_LEAK", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { id: 3, title: "ERR_03: SYSTEM_HALT", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.error("Audio play failed:", e));
    } else if (!isPlaying && audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleEnded = () => {
    nextTrack();
  };

  return (
    <div className="border-[4px] border-fuchsia-500 bg-black p-6 w-full max-w-sm mx-auto flex flex-col items-center gap-6 relative tear shadow-[0_0_20px_rgba(255,0,255,0.2)]">
      <div className="absolute top-0 left-0 w-full h-1 bg-cyan-400 animate-pulse" />
      
      <div className="w-full flex justify-between items-center z-10 border-b-2 border-cyan-500 pb-2">
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs md:text-sm">
          <span className={isPlaying ? "animate-bounce" : ""}>[ AUDIO_STREAM ]</span>
        </div>
      </div>

      <div className="text-center z-10 w-full">
        <div className="w-full h-24 bg-black border-2 border-fuchsia-500 mb-4 flex items-end justify-center gap-1 p-2 overflow-hidden relative">
          {/* Fake visualizer bars */}
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className={`w-4 bg-cyan-400 ${isPlaying ? 'animate-pulse' : ''}`}
              style={{
                height: isPlaying ? `${Math.random() * 90 + 10}%` : '10%',
                animationDuration: `${Math.random() * 0.3 + 0.1}s`
              }}
            />
          ))}
          <div className="absolute inset-0 bg-magenta-500 mix-blend-overlay opacity-40" style={{ animation: isPlaying ? 'glitch-anim-2 0.5s infinite' : 'none' }} />
        </div>
        <h3 className="text-fuchsia-500 font-mono text-sm md:text-lg truncate uppercase glitch" data-text={TRACKS[currentTrackIndex].title}>
          {TRACKS[currentTrackIndex].title}
        </h3>
        <p className="text-cyan-400 font-mono text-[10px] md:text-xs mt-2 uppercase">SEQ {currentTrackIndex + 1}/{TRACKS.length}</p>
      </div>

      <audio 
        ref={audioRef} 
        src={TRACKS[currentTrackIndex].url} 
        onEnded={handleEnded}
      />

      <div className="flex items-center justify-center gap-4 z-10 w-full font-mono">
        <button onClick={prevTrack} className="px-3 py-2 border-2 border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-black uppercase text-sm">
          {'<<'}
        </button>
        <button onClick={togglePlay} className="px-6 py-2 border-2 border-fuchsia-500 text-fuchsia-500 hover:bg-fuchsia-500 hover:text-black uppercase font-bold text-lg">
          {isPlaying ? 'HALT' : 'EXEC'}
        </button>
        <button onClick={nextTrack} className="px-3 py-2 border-2 border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-black uppercase text-sm">
          {'>>'}
        </button>
      </div>

      <div className="flex items-center gap-3 w-full px-2 z-10 font-mono text-[10px] md:text-xs text-fuchsia-500">
        <span>VOL</span>
        <input 
          type="range" 
          min="0" 
          max="1" 
          step="0.01" 
          value={isMuted ? 0 : volume}
          onChange={(e) => {
            setVolume(parseFloat(e.target.value));
            if (isMuted) setIsMuted(false);
          }}
          className="flex-1 appearance-none bg-black border border-cyan-500 h-2 cursor-pointer"
        />
      </div>
    </div>
  );
}
