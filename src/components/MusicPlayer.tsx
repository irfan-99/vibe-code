import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Terminal } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "NEURAL_NET.WAV",
    artist: "SYS.ADMIN",
    url: "https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3?filename=cyberpunk-2099-10701.mp3",
    color: "from-cyan-500 to-blue-500"
  },
  {
    id: 2,
    title: "DATA_CORRUPTION.MP3",
    artist: "UNKNOWN_ENTITY",
    url: "https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a73467.mp3?filename=cyberpunk-city-114626.mp3",
    color: "from-fuchsia-500 to-purple-500"
  },
  {
    id: 3,
    title: "SYSTEM_FAILURE.FLAC",
    artist: "GHOST_IN_MACHINE",
    url: "https://cdn.pixabay.com/download/audio/2022/11/22/audio_780b91c853.mp3?filename=cyberpunk-street-126522.mp3",
    color: "from-emerald-400 to-cyan-500"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(() => setIsPlaying(false));
    } else if (!isPlaying && audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newProgress = parseFloat(e.target.value);
    setProgress(newProgress);
    if (audioRef.current) {
      audioRef.current.currentTime = (newProgress / 100) * audioRef.current.duration;
    }
  };

  const toggleMute = () => setIsMuted(!isMuted);

  return (
    <div className="flex flex-col p-6 bg-black border-2 border-magenta-500 shadow-[0_0_20px_rgba(255,0,255,0.2)] relative w-full max-w-md">
      <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-cyan-500"></div>
      <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-magenta-500"></div>

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />

      <div className="flex items-center gap-2 mb-6 border-b-2 border-magenta-500/30 pb-2">
        <Terminal className="w-4 h-4 text-magenta-500" />
        <span className="text-magenta-500 font-mono text-xs tracking-widest uppercase">AUDIO_SUBSYSTEM</span>
      </div>

      <div className="flex items-center gap-4 mb-8">
        <div className="w-16 h-16 bg-black border-2 border-cyan-500 flex items-center justify-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3153201/pexels-photo-3153201.jpeg')] bg-cover bg-center opacity-50 mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-500"></div>
          <div className="absolute inset-0 bg-cyan-500/20 mix-blend-overlay"></div>
          {isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center gap-1">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-1 bg-cyan-400"
                  style={{
                    height: `${Math.random() * 60 + 20}%`,
                    animation: `pulse ${0.3 + i * 0.1}s infinite alternate`
                  }}
                />
              ))}
            </div>
          )}
        </div>
        <div className="flex-1 overflow-hidden">
          <div className="glitch-container">
            <h3 className="text-white font-mono text-sm truncate drop-shadow-[0_0_5px_rgba(255,255,255,0.8)] relative z-10">
              {currentTrack.title}
            </h3>
            <h3 className="text-cyan-400 font-mono text-sm truncate glitch-layer glitch-cyan">{currentTrack.title}</h3>
            <h3 className="text-fuchsia-500 font-mono text-sm truncate glitch-layer glitch-magenta">{currentTrack.title}</h3>
          </div>
          <p className="text-magenta-500 font-mono text-[10px] truncate tracking-widest mt-1">
            {currentTrack.artist}
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6 group">
        <input
          type="range"
          min="0"
          max="100"
          value={progress || 0}
          onChange={handleProgressChange}
          className="w-full h-1 bg-gray-800 rounded-none appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-cyan-400 [&::-webkit-slider-thumb]:rounded-none"
          style={{
            background: `linear-gradient(to right, #00ffff ${progress}%, #1f2937 ${progress}%)`
          }}
        />
        <div className="flex justify-between mt-2">
          <span className="text-cyan-600 font-mono text-[8px]">
            {audioRef.current ? formatTime(audioRef.current.currentTime) : '00:00'}
          </span>
          <span className="text-cyan-600 font-mono text-[8px]">
            {audioRef.current && !isNaN(audioRef.current.duration) ? formatTime(audioRef.current.duration) : '00:00'}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={handlePrev}
            className="text-gray-400 hover:text-cyan-400 transition-colors"
          >
            <SkipBack className="w-5 h-5" />
          </button>
          <button
            onClick={togglePlay}
            className="w-10 h-10 bg-black border-2 border-magenta-500 flex items-center justify-center text-magenta-500 hover:bg-magenta-500 hover:text-black transition-all shadow-[0_0_10px_rgba(255,0,255,0.4)]"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5" fill="currentColor" />
            ) : (
              <Play className="w-5 h-5 ml-1" fill="currentColor" />
            )}
          </button>
          <button
            onClick={handleNext}
            className="text-gray-400 hover:text-cyan-400 transition-colors"
          >
            <SkipForward className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={toggleMute} className="text-gray-400 hover:text-magenta-500 transition-colors">
            {isMuted || volume === 0 ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={isMuted ? 0 : volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-16 h-1 bg-gray-800 rounded-none appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-2 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-magenta-500 [&::-webkit-slider-thumb]:rounded-none"
            style={{
              background: `linear-gradient(to right, #ff00ff ${(isMuted ? 0 : volume) * 100}%, #1f2937 ${(isMuted ? 0 : volume) * 100}%)`
            }}
          />
        </div>
      </div>
    </div>
  );
}

function formatTime(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}
