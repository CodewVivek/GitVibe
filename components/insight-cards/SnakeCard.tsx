import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { EnhancedCommitData } from '@/types';
import { Play, RotateCcw, Trophy } from 'lucide-react';

interface SnakeCardProps {
    data: EnhancedCommitData;
    username: string;
    date: Date;
}

type Point = { x: number, y: number };
type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

const GRID_SIZE = 20;
const SPEED = 150;

export const SnakeCard: React.FC<SnakeCardProps> = ({ data, username }) => {
    const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
    const [food, setFood] = useState<Point>({ x: 15, y: 15 });
    const [direction, setDirection] = useState<Direction>('RIGHT');
    const [gameOver, setGameOver] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [score, setScore] = useState(0);
    const gridRef = useRef<HTMLDivElement>(null);
    const directionRef = useRef<Direction>('RIGHT'); // Ref to track latest direction to prevent quick double-turn bugs

    // Initialize/Reset
    const startGame = () => {
        setSnake([{ x: 10, y: 10 }]);
        setFood(spawnFood());
        setDirection('RIGHT');
        directionRef.current = 'RIGHT';
        setGameOver(false);
        setIsPlaying(true);
        setScore(0);
    };

    const spawnFood = (): Point => {
        return {
            x: Math.floor(Math.random() * GRID_SIZE),
            y: Math.floor(Math.random() * GRID_SIZE),
        };
    };

    // Keyboard Controls
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (!isPlaying) return;

            // Prevent scrolling with arrows
            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
                e.preventDefault();
            }

            switch (e.key) {
                case 'ArrowUp':
                    if (directionRef.current !== 'DOWN') changeDir('UP');
                    break;
                case 'ArrowDown':
                    if (directionRef.current !== 'UP') changeDir('DOWN');
                    break;
                case 'ArrowLeft':
                    if (directionRef.current !== 'RIGHT') changeDir('LEFT');
                    break;
                case 'ArrowRight':
                    if (directionRef.current !== 'LEFT') changeDir('RIGHT');
                    break;
            }
        };

        const changeDir = (newDir: Direction) => {
            setDirection(newDir);
            directionRef.current = newDir;
        }

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isPlaying]);

    // Game Loop
    useEffect(() => {
        if (!isPlaying || gameOver) return;

        const moveSnake = setInterval(() => {
            setSnake(prevSnake => {
                const head = { ...prevSnake[0] };

                switch (direction) {
                    case 'UP': head.y -= 1; break;
                    case 'DOWN': head.y += 1; break;
                    case 'LEFT': head.x -= 1; break;
                    case 'RIGHT': head.x += 1; break;
                }

                // Check collision with walls
                if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
                    setGameOver(true);
                    return prevSnake;
                }

                // Check collision with self
                if (prevSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
                    setGameOver(true);
                    return prevSnake;
                }

                const newSnake = [head, ...prevSnake];

                // Check food
                if (head.x === food.x && head.y === food.y) {
                    setScore(s => s + 1);
                    setFood(spawnFood());
                    // Don't pop tail, snake grows
                } else {
                    newSnake.pop(); // Remove tail
                }

                return newSnake;
            });
        }, SPEED);

        return () => clearInterval(moveSnake);
    }, [isPlaying, gameOver, direction, food]);

    return (
        <div className="w-full h-full bg-[#0d1117] relative flex flex-col items-center justify-center p-4 font-mono text-[#39d353]">

            {/* Header */}
            {isPlaying && (
                <div className="absolute top-4 w-full flex justify-between px-6 border-b border-[#30363d] pb-2">
                    <span className="font-bold flex items-center gap-2">
                        <span className="w-3 h-3 bg-[#39d353] rounded-sm"></span>
                        GIT SNAKE
                    </span>
                    <span className="font-bold">CONTRIBUTIONS: {score}</span>
                </div>
            )}

            {/* Game Grid */}
            <div
                ref={gridRef}
                className="relative bg-[#010409] border border-[#30363d] rounded-md shadow-lg"
                style={{
                    width: '280px',
                    height: '280px',
                    display: 'grid',
                    gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
                    gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
                }}
            >
                {/* Snake */}
                {snake.map((segment, i) => (
                    <div
                        key={`${segment.x}-${segment.y}-${i}`}
                        className="bg-[#39d353] rounded-sm border border-[#0d1117]"
                        style={{
                            gridColumnStart: segment.x + 1,
                            gridRowStart: segment.y + 1,
                            opacity: i === 0 ? 1 : 0.4 + (0.6 * ((snake.length - i) / snake.length)) // Gradient tail
                        }}
                    />
                ))}

                {/* Food */}
                <div
                    className="bg-[#f0f6fc] rounded-full animate-pulse shadow-[0_0_10px_white]"
                    style={{
                        gridColumnStart: food.x + 1,
                        gridRowStart: food.y + 1,
                    }}
                />

                {/* Overlays */}
                {!isPlaying && !gameOver && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0d1117] z-20">
                        {/* Arcade Poster Style Cover */}
                        <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-[#39d353]/5 blur-[60px]" />
                        </div>

                        <div className="relative z-10 flex flex-col items-center p-6 text-center">
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="mb-6 p-4 bg-[#161b22] border-4 border-[#39d353] shadow-[8px_8px_0_0_#238636] relative"
                            >
                                {/* Avatar Integration */}
                                <div className="absolute -top-6 -left-6 w-12 h-12 rounded border-2 border-[#39d353] overflow-hidden bg-[#0d1117] shadow-lg">
                                    <img src={data.avatarUrl} className="w-full h-full object-cover pixel-art grayscale contrast-125" alt={username} />
                                </div>

                                <div className="text-4xl mb-2">🐍</div>
                                <h2 className="text-2xl font-black tracking-tighter text-white">GIT SNAKE</h2>
                                <p className="text-[10px] text-[#39d353] font-bold tracking-[0.2em] uppercase mt-1">@{username.toUpperCase()}'S GRIND</p>
                            </motion.div>

                            <div className="space-y-4 w-full max-w-[200px]">
                                <div className="flex justify-between items-center text-[10px] border-b border-[#30363d] pb-1 opacity-70">
                                    <span>DIFFICULTY</span>
                                    <span>HARDCORE</span>
                                </div>
                                <div className="flex justify-between items-center text-[10px] border-b border-[#30363d] pb-1 opacity-70">
                                    <span>INPUT</span>
                                    <span>ARROWS / SWIPE</span>
                                </div>
                            </div>

                            <button
                                onClick={startGame}
                                className="mt-8 bg-[#238636] text-white px-8 py-3 rounded-md font-bold hover:bg-[#2ea043] transition-all flex items-center gap-3 border-2 border-white/10 shadow-lg hover:scale-105 active:scale-95"
                            >
                                <Play className="w-5 h-5 fill-white" /> INSERT COIN
                            </button>
                        </div>
                    </div>
                )}

                {gameOver && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-red-900/40 backdrop-blur-sm z-20">
                        <div className="bg-[#161b22] p-6 rounded-xl border border-[#30363d] flex flex-col items-center shadow-2xl">
                            <h3 className="text-xl font-bold text-white mb-2">MERGE CONFLICT!</h3>
                            <div className="flex items-center gap-2 mb-4 text-[#39d353]">
                                <Trophy className="w-4 h-4" />
                                <span className="text-lg font-bold">{score} Commits</span>
                            </div>
                            <button
                                onClick={startGame}
                                className="bg-[#238636] text-white px-4 py-2 rounded-md font-bold hover:bg-[#2ea043] transition-colors flex items-center gap-2"
                            >
                                <RotateCcw className="w-4 h-4" /> RETRY
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Hint */}
            <div className="absolute bottom-4 text-[10px] text-[#8b949e] opacity-50">
                Collect pixels to fill the contribution graph
            </div>

        </div>
    );
};
