import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Trophy, Play, RotateCcw } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SPEED = 120;

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [direction, setDirection] = useState<Point>({ x: 0, y: -1 });
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const directionRef = useRef(direction);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      if (!currentSnake.some((segment) => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setDirection({ x: 0, y: -1 });
    directionRef.current = { x: 0, y: -1 };
    setFood(generateFood([{ x: 10, y: 10 }]));
    setGameOver(false);
    setScore(0);
    setIsPlaying(true);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isPlaying) return;
      
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
      }

      const currentDir = directionRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currentDir.y !== 1) directionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currentDir.y !== -1) directionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currentDir.x !== 1) directionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currentDir.x !== -1) directionRef.current = { x: 1, y: 0 };
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying || gameOver) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y,
        };

        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          setIsPlaying(false);
          if (score > highScore) setHighScore(score);
          return prevSnake;
        }

        if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          setIsPlaying(false);
          if (score > highScore) setHighScore(score);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const speed = Math.max(40, INITIAL_SPEED - Math.floor(score / 50) * 10);
    const intervalId = setInterval(moveSnake, speed);

    return () => clearInterval(intervalId);
  }, [isPlaying, gameOver, food, score, highScore, generateFood]);

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-black border-2 border-cyan-500 shadow-[0_0_20px_rgba(0,255,255,0.2)] relative">
      <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-magenta-500"></div>
      <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-cyan-500"></div>

      {/* Header / Scoreboard */}
      <div className="flex w-full justify-between items-center mb-6 px-4 font-mono">
        <div className="flex flex-col">
          <span className="text-cyan-400 text-[10px] uppercase tracking-widest">Score</span>
          <span className="text-2xl text-white drop-shadow-[0_0_5px_rgba(0,255,255,0.8)]">
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-magenta-500 text-[10px] uppercase tracking-widest flex items-center gap-1">
            <Trophy className="w-3 h-3" /> High Score
          </span>
          <span className="text-xl text-white/80">
            {highScore.toString().padStart(4, '0')}
          </span>
        </div>
      </div>

      {/* Game Grid */}
      <div 
        className={`relative bg-black border-2 ${gameOver ? 'border-red-500' : 'border-cyan-500/50'} overflow-hidden`}
        style={{
          width: `${GRID_SIZE * 20}px`,
          height: `${GRID_SIZE * 20}px`,
        }}
      >
        <div className="absolute inset-0" 
             style={{
               backgroundImage: 'linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)',
               backgroundSize: '20px 20px'
             }}>
        </div>

        {/* Snake */}
        {snake.map((segment, index) => {
          const isHead = index === 0;
          return (
            <div
              key={`${segment.x}-${segment.y}-${index}`}
              className="absolute"
              style={{
                left: `${segment.x * 20}px`,
                top: `${segment.y * 20}px`,
                width: '20px',
                height: '20px',
                backgroundColor: isHead ? '#00ffff' : '#008888',
                boxShadow: isHead ? '0 0 10px #00ffff' : 'none',
                zIndex: 10,
              }}
            />
          );
        })}

        {/* Food */}
        <div
          className="absolute"
          style={{
            left: `${food.x * 20}px`,
            top: `${food.y * 20}px`,
            width: '20px',
            height: '20px',
            backgroundColor: '#ff00ff',
            boxShadow: '0 0 10px #ff00ff',
            zIndex: 5,
            animation: 'pulse 0.5s infinite alternate',
          }}
        />

        {/* Overlays */}
        {!isPlaying && !gameOver && (
          <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-20">
            <button
              onClick={resetGame}
              className="group flex flex-col items-center gap-3 transition-transform hover:scale-110"
            >
              <div className="w-16 h-16 bg-black flex items-center justify-center border-2 border-cyan-500 group-hover:bg-cyan-500/20 group-hover:shadow-[0_0_20px_rgba(0,255,255,0.6)] transition-all">
                <Play className="w-8 h-8 text-cyan-400 ml-1" fill="currentColor" />
              </div>
              <span className="text-cyan-400 font-mono tracking-widest uppercase text-xs font-bold group-hover:text-white">INITIATE</span>
            </button>
          </div>
        )}

        {gameOver && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-20">
            <div className="glitch-container mb-4">
              <h2 className="text-3xl font-mono text-red-500 drop-shadow-[0_0_10px_rgba(255,0,0,0.8)] relative z-10">
                FATAL ERROR
              </h2>
              <h2 className="text-3xl font-mono text-cyan-400 glitch-layer glitch-cyan">FATAL ERROR</h2>
              <h2 className="text-3xl font-mono text-fuchsia-500 glitch-layer glitch-magenta">FATAL ERROR</h2>
            </div>
            <p className="text-gray-400 font-mono text-xs mb-8">SCORE: {score}</p>
            <button
              onClick={resetGame}
              className="group flex items-center gap-2 px-4 py-2 bg-black border-2 border-red-500 text-red-500 font-mono text-xs font-bold tracking-wider hover:bg-red-500 hover:text-black transition-all shadow-[0_0_10px_rgba(255,0,0,0.4)]"
            >
              <RotateCcw className="w-4 h-4" />
              REBOOT
            </button>
          </div>
        )}
      </div>
      
      <div className="mt-6 text-cyan-600 font-mono text-[10px] text-center tracking-widest">
        INPUT: [W,A,S,D] OR [ARROWS]
      </div>
    </div>
  );
}
