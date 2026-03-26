import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Terminal } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-hidden relative flex flex-col items-center justify-center p-4">
      {/* Glitch & CRT Effects */}
      <div className="absolute inset-0 scanlines z-50"></div>
      <div className="absolute inset-0 bg-static z-40"></div>
      
      {/* Top Left Decoration (Python & Dangerous Game) */}
      <div className="absolute top-8 left-4 md:top-12 md:left-8 z-20 pointer-events-none">
        <div className="border-2 border-cyan-500 p-4 md:p-6 shadow-[0_0_20px_rgba(0,255,255,0.3)] bg-black flex flex-col gap-4 relative">
          <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-magenta-500"></div>
          <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-cyan-500"></div>
          
          {/* Blue Box (Python) */}
          <div className="border-2 border-magenta-500 w-24 h-24 md:w-32 md:h-32 overflow-hidden relative filter contrast-150 grayscale">
            <img 
              src="https://images.pexels.com/photos/80469/snake-python-reptile-mamba-80469.jpeg?auto=compress&cs=tinysrgb&w=300" 
              alt="Python"
              className="w-full h-full object-cover mix-blend-luminosity"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-cyan-500/30 mix-blend-overlay"></div>
          </div>

          {/* Fire Text */}
          <h2 dir="rtl" className="text-4xl md:text-6xl font-mono tracking-tighter leading-tight bg-clip-text text-transparent bg-gradient-to-b from-yellow-300 via-orange-500 to-red-600 drop-shadow-[0_2px_10px_rgba(239,68,68,0.8)] glitch-container" style={{ transform: 'skew(-5deg)' }}>
            <span className="relative z-10">خطرناک<br/>کھیل</span>
            <span className="glitch-layer glitch-cyan text-cyan-400">خطرناک<br/>کھیل</span>
            <span className="glitch-layer glitch-magenta text-fuchsia-500">خطرناک<br/>کھیل</span>
          </h2>
        </div>
      </div>

      {/* Right Side Decoration (Man with MP40) */}
      <div className="absolute top-8 right-4 md:top-12 md:right-8 z-20 pointer-events-none hidden lg:block">
        <div className="border-2 border-fuchsia-500 p-4 shadow-[0_0_20px_rgba(255,0,255,0.3)] bg-black flex flex-col items-center gap-3 relative">
          <div className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-cyan-500"></div>
          <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-magenta-500"></div>
          
          <div className="border-2 border-cyan-500 w-28 h-40 md:w-40 md:h-56 overflow-hidden relative">
            <img 
              src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80" 
              alt="Man staring seriously"
              className="w-full h-full object-cover grayscale contrast-200"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-fuchsia-500/40 mix-blend-overlay"></div>
          </div>
          <div className="px-3 py-2 bg-black border border-red-500 font-mono text-xs font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(239,68,68,0.6)] text-center glitch-container">
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-yellow-300 via-orange-500 to-red-600 drop-shadow-[0_2px_5px_rgba(239,68,68,0.8)] relative z-10">
              Be careful,<br/>you are in danger
            </span>
            <span className="glitch-layer glitch-cyan text-cyan-400">Be careful,<br/>you are in danger</span>
            <span className="glitch-layer glitch-magenta text-fuchsia-500">Be careful,<br/>you are in danger</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="w-full flex justify-center z-10 mb-8 mt-4 pt-10">
        <div className="glitch-container">
          <h1 className="text-3xl md:text-5xl font-mono tracking-tighter flex items-center gap-3 text-white drop-shadow-[0_0_15px_rgba(0,255,255,0.8)] relative z-10">
            <Terminal className="w-8 h-8 text-cyan-400 animate-pulse" />
            SYS.OVERRIDE_
          </h1>
          <h1 className="text-3xl md:text-5xl font-mono tracking-tighter flex items-center gap-3 text-cyan-400 glitch-layer glitch-cyan">
            <Terminal className="w-8 h-8 text-cyan-400" />
            SYS.OVERRIDE_
          </h1>
          <h1 className="text-3xl md:text-5xl font-mono tracking-tighter flex items-center gap-3 text-fuchsia-500 glitch-layer glitch-magenta">
            <Terminal className="w-8 h-8 text-cyan-400" />
            SYS.OVERRIDE_
          </h1>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex flex-col xl:flex-row items-center justify-center gap-12 w-full max-w-7xl z-10 flex-1">
        
        {/* Left/Top: Game Area */}
        <div className="flex-1 flex justify-center xl:justify-end w-full">
          <SnakeGame />
        </div>

        {/* Right/Bottom: Music Player */}
        <div className="flex-1 flex justify-center xl:justify-start w-full">
          <MusicPlayer />
        </div>

      </main>

      {/* Footer */}
      <footer className="w-full text-center text-cyan-500 text-xs font-mono tracking-widest uppercase mt-8 mb-4 z-10 animate-pulse">
        NEURAL LINK ESTABLISHED • PROCEED WITH CAUTION
      </footer>
    </div>
  );
}
