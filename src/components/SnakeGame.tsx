import React, { useState, useEffect, useCallback, useRef } from 'react';

type Point = { x: number; y: number };
type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

const GRID_SIZE = 20;
const CELL_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const GAME_SPEED = 80;

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  
  const lastProcessedDirection = useRef<Direction>(INITIAL_DIRECTION);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    let isOccupied = true;
    while (isOccupied) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      isOccupied = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
    }
    return newFood!;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    lastProcessedDirection.current = INITIAL_DIRECTION;
    setScore(0);
    setGameOver(false);
    setFood(generateFood(INITIAL_SNAKE));
    setHasStarted(true);
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' && hasStarted && !gameOver) {
        setIsPaused(p => !p);
        return;
      }

      if (!hasStarted || gameOver || isPaused) return;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (lastProcessedDirection.current !== 'DOWN') setDirection('UP');
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (lastProcessedDirection.current !== 'UP') setDirection('DOWN');
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (lastProcessedDirection.current !== 'RIGHT') setDirection('LEFT');
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (lastProcessedDirection.current !== 'LEFT') setDirection('RIGHT');
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasStarted, gameOver, isPaused]);

  useEffect(() => {
    if (!hasStarted || gameOver || isPaused) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = { ...head };

        lastProcessedDirection.current = direction;

        switch (direction) {
          case 'UP': newHead.y -= 1; break;
          case 'DOWN': newHead.y += 1; break;
          case 'LEFT': newHead.x -= 1; break;
          case 'RIGHT': newHead.x += 1; break;
        }

        if (
          newHead.x < 0 || 
          newHead.x >= GRID_SIZE || 
          newHead.y < 0 || 
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const intervalId = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(intervalId);
  }, [hasStarted, gameOver, isPaused, direction, food, generateFood]);

  return (
    <div className="flex flex-col items-center w-full tear">
      <div className="flex justify-between items-end w-full max-w-[400px] mb-2 px-2 font-mono">
        <div>
          <div className="text-cyan-500 text-[10px] uppercase mb-1">DATA_COLLECTED</div>
          <div className="text-fuchsia-500 text-xl md:text-2xl font-bold">
            {score.toString().padStart(4, '0')}
          </div>
        </div>
        {isPaused && !gameOver && (
          <div className="text-cyan-400 text-lg md:text-xl font-bold animate-pulse glitch" data-text="SUSPENDED">
            SUSPENDED
          </div>
        )}
      </div>

      <div 
        className="relative bg-black border-[4px] border-cyan-500 overflow-hidden shadow-[0_0_20px_rgba(0,255,255,0.2)]"
        style={{ 
          width: GRID_SIZE * CELL_SIZE, 
          height: GRID_SIZE * CELL_SIZE,
        }}
      >
        <div className="absolute inset-0 opacity-20 pointer-events-none" 
             style={{
               backgroundImage: `linear-gradient(to right, #f0f 1px, transparent 1px), linear-gradient(to bottom, #f0f 1px, transparent 1px)`,
               backgroundSize: `${CELL_SIZE}px ${CELL_SIZE}px`
             }}
        />

        {!hasStarted && !gameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 z-20">
            <h2 className="text-3xl md:text-4xl font-mono text-fuchsia-500 mb-8 glitch" data-text="SNAKE.EXE">
              SNAKE.EXE
            </h2>
            <button 
              onClick={resetGame}
              className="px-6 py-2 border-2 border-cyan-500 text-cyan-400 font-mono hover:bg-cyan-500 hover:text-black uppercase text-sm md:text-base"
            >
              [ BOOT_SEQUENCE ]
            </button>
            <div className="flex flex-col gap-2 mt-8 text-fuchsia-500 font-mono text-[10px] md:text-xs text-center">
              <span>INPUT: W A S D</span>
              <span>INTERRUPT: SPACE</span>
            </div>
          </div>
        )}

        {gameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 z-20">
            <h2 className="text-3xl md:text-4xl font-mono text-cyan-500 mb-2 glitch" data-text="FATAL_ERR">
              FATAL_ERR
            </h2>
            <p className="text-fuchsia-500 font-mono text-xs md:text-sm mb-8 uppercase">OVERFLOW: {score}</p>
            <button 
              onClick={resetGame}
              className="px-6 py-2 border-2 border-fuchsia-500 text-fuchsia-500 font-mono hover:bg-fuchsia-500 hover:text-black uppercase text-sm md:text-base"
            >
              [ RETRY_INJECT ]
            </button>
          </div>
        )}

        {/* Food */}
        <div 
          className="absolute bg-cyan-400 z-10"
          style={{
            width: CELL_SIZE,
            height: CELL_SIZE,
            left: food.x * CELL_SIZE,
            top: food.y * CELL_SIZE,
            animation: 'glitch-anim 0.2s infinite alternate-reverse'
          }}
        />

        {/* Snake */}
        {snake.map((segment, index) => {
          const isHead = index === 0;
          return (
            <div 
              key={`${segment.x}-${segment.y}-${index}`}
              className={`absolute ${isHead ? 'bg-fuchsia-500 z-10' : 'bg-fuchsia-800'}`}
              style={{
                width: CELL_SIZE,
                height: CELL_SIZE,
                left: segment.x * CELL_SIZE,
                top: segment.y * CELL_SIZE,
              }}
            >
              {isHead && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-2 h-2 bg-black" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
