import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden font-sans selection:bg-cyan-500/50 selection:text-black">
      <div className="noise-overlay" />
      <div className="scanlines" />
      
      <div className="z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        <div className="lg:col-span-12 text-center mb-2 lg:mb-8 tear">
          <h1 className="text-5xl md:text-7xl font-mono text-fuchsia-500 tracking-tighter glitch" data-text="SYS.CORRUPT">
            SYS.CORRUPT
          </h1>
          <p className="text-cyan-400 font-mono mt-3 tracking-[0.2em] text-xs md:text-sm uppercase bg-black border border-cyan-500 inline-block px-2 py-1">
            UNAUTHORIZED ACCESS DETECTED
          </p>
        </div>

        <div className="lg:col-span-8 flex justify-center order-2 lg:order-1 w-full">
          <SnakeGame />
        </div>

        <div className="lg:col-span-4 flex justify-center order-1 lg:order-2 w-full">
          <MusicPlayer />
        </div>

      </div>
      
      <div className="absolute bottom-4 left-4 text-fuchsia-500 font-mono text-[10px] tracking-widest z-10 animate-pulse">
        ERR_CODE: 0x000000F4
      </div>
      <div className="absolute bottom-4 right-4 text-cyan-500 font-mono text-[10px] tracking-widest z-10">
        SEC_LEVEL: COMPROMISED
      </div>
    </div>
  );
}
