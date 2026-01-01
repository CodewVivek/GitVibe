import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { EnhancedCommitData } from '@/types';
import { Play, RotateCcw, Trophy } from 'lucide-react';

interface BrickBreakerCardProps {
    data: EnhancedCommitData;
    username: string;
    date: Date;
}

const GAME_WIDTH = 300;
const GAME_HEIGHT = 280;
const PADDLE_WIDTH = 60;
const PADDLE_HEIGHT = 10;
const BALL_SIZE = 8;
const BRICK_Rows = 5;
const BRICK_COLS = 6;
const BRICK_HEIGHT = 15;
const BRICK_GAP = 4;
const BRICK_WIDTH = (GAME_WIDTH - (BRICK_COLS + 1) * BRICK_GAP) / BRICK_COLS;

type Brick = { id: number; x: number; y: number; active: boolean; color: string };

const BRICK_COLORS = [
    'bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500', 'bg-blue-500'
];

export const BrickBreakerCard: React.FC<BrickBreakerCardProps> = ({ data, username }) => {
    const [gameState, setGameState] = useState<'IDLE' | 'PLAYING' | 'GAMEOVER' | 'VICTORY'>('IDLE');
    const [score, setScore] = useState(0);
    const [scale, setScale] = useState(1);
    const containerRef = useRef<HTMLDivElement>(null);

    // Responsive Scaling
    useEffect(() => {
        const updateScale = () => {
            if (containerRef.current) {
                const { clientWidth, clientHeight } = containerRef.current;
                const scaleX = clientWidth / GAME_WIDTH;
                const scaleY = clientHeight / GAME_HEIGHT;

                // Use the smaller scale to ensure it fits (contain)
                // Cap at 1.5 to prevent pixelation on massive screens
                setScale(Math.min(scaleX, scaleY, 1.5));
            }
        };

        window.addEventListener('resize', updateScale);
        updateScale(); // Initial

        // Small delay to catching layout settling
        setTimeout(updateScale, 100);

        return () => window.removeEventListener('resize', updateScale);
    }, []);

    const [paddleX, setPaddleX] = useState(GAME_WIDTH / 2 - PADDLE_WIDTH / 2);
    const [ballX, setBallX] = useState(GAME_WIDTH / 2);
    const [ballY, setBallY] = useState(GAME_HEIGHT - 30);
    // Draw bricks via state is fine since they don't move every frame, only toggle
    const [bricks, setBricks] = useState<Brick[]>([]);

    // Game Loop Refs
    const stateRef = useRef({
        paddleX: GAME_WIDTH / 2 - PADDLE_WIDTH / 2,
        ballX: GAME_WIDTH / 2,
        ballY: GAME_HEIGHT - 30,
        ballVelX: 2,
        ballVelY: -2,
        bricks: [] as Brick[],
        score: 0
    });
    const keysRef = useRef<{ [key: string]: boolean }>({});
    const requestRef = useRef<number>(0);

    // Initialize Bricks
    const initBricks = () => {
        const newBricks: Brick[] = [];
        for (let r = 0; r < BRICK_Rows; r++) {
            for (let c = 0; c < BRICK_COLS; c++) {
                newBricks.push({
                    id: r * BRICK_COLS + c,
                    x: BRICK_GAP + c * (BRICK_WIDTH + BRICK_GAP),
                    y: BRICK_GAP + r * (BRICK_HEIGHT + BRICK_GAP) + 30, // Offset from top
                    active: true,
                    color: BRICK_COLORS[r % BRICK_COLORS.length]
                });
            }
        }
        return newBricks;
    };

    // Keyboard Input
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (gameState !== 'PLAYING') return;
            keysRef.current[e.code] = true;
            if (['ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
        };
        const handleKeyUp = (e: KeyboardEvent) => {
            keysRef.current[e.code] = false;
        };
        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        };
    }, [gameState]);

    const startGame = () => {
        const initialBricks = initBricks();
        stateRef.current = {
            paddleX: GAME_WIDTH / 2 - PADDLE_WIDTH / 2,
            ballX: GAME_WIDTH / 2,
            ballY: GAME_HEIGHT - 30,
            ballVelX: (Math.random() > 0.5 ? 2.5 : -2.5),
            ballVelY: -3,
            bricks: initialBricks,
            score: 0
        };
        setBricks(initialBricks);
        setScore(0);
        setGameState('PLAYING');
        requestRef.current = requestAnimationFrame(gameLoop);
    };

    const gameLoop = () => {
        const state = stateRef.current;
        let { paddleX, ballX, ballY, ballVelX, ballVelY, bricks, score } = state;

        // 1. Paddle Movement
        if (keysRef.current['ArrowLeft']) paddleX -= 6;
        if (keysRef.current['ArrowRight']) paddleX += 6;
        paddleX = Math.max(0, Math.min(GAME_WIDTH - PADDLE_WIDTH, paddleX));
        state.paddleX = paddleX;

        // 2. Ball Movement
        ballX += ballVelX;
        ballY += ballVelY;

        // 3. Wall Collisions
        if (ballX <= 0 || ballX >= GAME_WIDTH - BALL_SIZE) ballVelX *= -1;
        if (ballY <= 0) ballVelY *= -1; // Ceiling

        // 4. Paddle Collision
        if (
            ballY + BALL_SIZE >= GAME_HEIGHT - 20 && // Paddle Y level (approx)
            ballY + BALL_SIZE <= GAME_HEIGHT - 10 &&
            ballX + BALL_SIZE >= paddleX &&
            ballX <= paddleX + PADDLE_WIDTH
        ) {
            ballVelY = -Math.abs(ballVelY); // Bounce up

            // Add some "english" based on where it hit the paddle
            const hitPoint = (ballX + BALL_SIZE / 2) - (paddleX + PADDLE_WIDTH / 2);
            ballVelX += hitPoint * 0.1;
            // Clamp speed
            ballVelX = Math.max(-5, Math.min(5, ballVelX));
        }

        // 5. Brick Collision
        let hitBrick = false;
        for (let i = 0; i < bricks.length; i++) {
            const b = bricks[i];
            if (b.active) {
                if (
                    ballX + BALL_SIZE > b.x &&
                    ballX < b.x + BRICK_WIDTH &&
                    ballY + BALL_SIZE > b.y &&
                    ballY < b.y + BRICK_HEIGHT
                ) {
                    b.active = false;
                    score += 100;

                    // Bounce & Increase Speed (Progressive Difficulty)
                    // Increase speed by 5% per hit, cap at 8
                    const SPEED_MULTIPLIER = 1.05;
                    const MAX_SPEED = 8;

                    ballVelY = -ballVelY * SPEED_MULTIPLIER;
                    ballVelX = ballVelX * SPEED_MULTIPLIER;

                    // Clamp speed
                    if (Math.abs(ballVelX) > MAX_SPEED) ballVelX = Math.sign(ballVelX) * MAX_SPEED;
                    if (Math.abs(ballVelY) > MAX_SPEED) ballVelY = Math.sign(ballVelY) * MAX_SPEED;

                    // Prevent vertical loops (Minimum X Velocity)
                    if (Math.abs(ballVelX) < 0.5) {
                        ballVelX = (ballVelX >= 0 ? 1 : -1) * 0.5;
                    }

                    hitBrick = true;
                    break;
                }
            }
        }

        // 6. Game Over Check
        if (ballY > GAME_HEIGHT) {
            setGameState('GAMEOVER');
            return; // Stop loop
        }

        // 7. Victory Check
        if (bricks.every(b => !b.active)) {
            setGameState('VICTORY');
            return;
        }

        state.ballX = ballX;
        state.ballY = ballY;
        state.ballVelX = ballVelX;
        state.ballVelY = ballVelY;
        state.bricks = bricks; // Updates ref logic
        state.score = score;

        // Sync React State for Rendering (Batched implicitly by React 18 usually, but rAF might need help)
        // Optimization: Only update React state if needed? For smooth 60fps, updating react state every frame is actually OK for simple DOM.
        setPaddleX(paddleX);
        setBallX(ballX);
        setBallY(ballY);
        setScore(score);
        if (hitBrick) setBricks([...bricks]); // Trigger re-render of bricks only on hit

        requestRef.current = requestAnimationFrame(gameLoop);
    };

    // Pointer/Touch Controls
    const handlePointerMove = (e: React.PointerEvent) => {
        if (gameState !== 'PLAYING') return;
        const rect = e.currentTarget.getBoundingClientRect();

        // Account for scaling calculation to map pointer correctly
        // (x - rect.left) is the pixel position in the element.
        // rect.width is the SCALED width.
        // We want position in GAME_WIDTH coordinates.
        const x = e.clientX - rect.left;

        // rect.width = GAME_WIDTH * scale roughly, but simpler:
        const scaleX = GAME_WIDTH / rect.width;
        const gameX = x * scaleX;

        // Center paddle on finger
        stateRef.current.paddleX = Math.max(0, Math.min(GAME_WIDTH - PADDLE_WIDTH, gameX - PADDLE_WIDTH / 2));
    };

    const handlePointerDown = (e: React.PointerEvent) => {
        e.stopPropagation(); // Prevent scroll
    };

    return (
        <div
            className="w-full h-full bg-neutral-900 relative user-select-none touch-none overflow-hidden flex flex-col items-center justify-center font-mono"
            style={{ touchAction: 'none' }}
        >
            {/* Wrapper for responsive scaling */}
            <div
                ref={containerRef}
                style={{
                    touchAction: 'none',
                    transform: `scale(${scale})`,
                    width: GAME_WIDTH,
                    height: GAME_HEIGHT,
                    transformOrigin: 'center center'
                }}
                className="relative bg-black/50 overflow-hidden shadow-xl"
                onPointerMove={handlePointerMove}
                onPointerDown={handlePointerDown}
            >
                {/* Game Area */}
                {gameState === 'PLAYING' && (
                    <div className="absolute inset-0 border-2 border-neutral-700">

                        {/* Bricks */}
                        {bricks.map(b => (
                            b.active && (
                                <div
                                    key={b.id}
                                    className={`absolute rounded-sm border-b-2 border-r-2 border-black/20 ${b.color}`}
                                    style={{
                                        left: b.x,
                                        top: b.y,
                                        width: BRICK_WIDTH,
                                        height: BRICK_HEIGHT
                                    }}
                                />
                            )
                        ))}

                        {/* Paddle */}
                        <div
                            className="absolute bottom-[20px] h-[10px] bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.8)]"
                            style={{
                                left: paddleX,
                                width: PADDLE_WIDTH,
                            }}
                        />

                        {/* Ball */}
                        <div
                            className="absolute bg-white rounded-full shadow-[0_0_8px_white]"
                            style={{
                                left: ballX,
                                top: ballY,
                                width: BALL_SIZE,
                                height: BALL_SIZE
                            }}
                        />

                        {/* Score */}
                        <div className="absolute top-2 right-2 text-xs font-bold text-white/50">
                            {score}
                        </div>
                    </div>
                )}

                {/* Menu Screens */}
                {gameState === 'IDLE' && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0a0a0a] z-20">
                        {/* Neon Glow & Background Pattern */}
                        <div className="absolute inset-0 pointer-events-none">
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-orange-500/5 blur-[100px]" />
                            <div className="w-full h-full opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                        </div>

                        <div className="relative z-10 flex flex-col items-center p-6 text-center">
                            <motion.div
                                initial={{ scale: 0.8, rotate: -2 }}
                                animate={{ scale: 1, rotate: 0 }}
                                className="mb-8 p-6 bg-gradient-to-br from-neutral-900 to-black border-2 border-orange-500 shadow-[0_0_30px_rgba(249,115,22,0.3)] rounded-2xl relative"
                            >
                                {/* User Avatar Integration */}
                                <div className="absolute -top-6 -right-6 w-12 h-12 rounded-full border-4 border-orange-500 overflow-hidden shadow-lg bg-black">
                                    <img src={data.avatarUrl} className="w-full h-full object-cover" alt={username} />
                                </div>

                                <div className="flex justify-center -space-x-2 mb-4">
                                    <div className="w-8 h-4 bg-red-500 rounded-sm border border-black/20" />
                                    <div className="w-8 h-4 bg-orange-500 rounded-sm border border-black/20" />
                                    <div className="w-8 h-4 bg-yellow-500 rounded-sm border border-black/20" />
                                </div>
                                <h2 className="text-3xl font-black italic tracking-tighter text-white uppercase">BRICK BREAKER</h2>
                                <p className="text-[10px] text-orange-400 font-bold tracking-[0.5em] uppercase mt-2">SMASH THE STACK</p>
                            </motion.div>

                            <div className="flex gap-6 mb-8">
                                <div className="text-center">
                                    <p className="text-[8px] text-neutral-500 uppercase tracking-widest mb-1">STAGES</p>
                                    <p className="text-xs text-white font-bold font-mono">INFINITY</p>
                                </div>
                                <div className="w-[1px] h-8 bg-white/10" />
                                <div className="text-center">
                                    <p className="text-[8px] text-neutral-500 uppercase tracking-widest mb-1">PLAYER</p>
                                    <p className="text-xs text-orange-400 font-bold font-mono truncate max-w-[80px] uppercase">{username}</p>
                                </div>
                            </div>

                            <button
                                onClick={startGame}
                                className="bg-orange-600 hover:bg-orange-500 text-white px-10 py-3 rounded-full font-bold transition-all shadow-lg hover:shadow-orange-500/40 flex items-center gap-3 border border-orange-400/30 hover:scale-105 active:scale-95"
                            >
                                <Play className="w-5 h-5 fill-white" /> START GAME
                            </button>
                        </div>
                    </div>
                )}

                {(gameState === 'GAMEOVER' || gameState === 'VICTORY') && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center space-y-4 z-10 p-6 bg-black/80 rounded-xl backdrop-blur-sm border border-neutral-800 animate-in fade-in zoom-in duration-300">
                        <div className="text-4xl mb-2">{gameState === 'VICTORY' ? '🎉' : '💥'}</div>
                        <h2 className="text-2xl font-bold text-white">
                            {gameState === 'VICTORY' ? 'CLEARED!' : 'GAME OVER'}
                        </h2>
                        <div className="flex flex-col gap-1">
                            <span className="text-sm text-neutral-400">SCORE</span>
                            <span className="text-3xl font-mono font-bold text-yellow-400">{score}</span>
                        </div>
                        <button
                            onClick={startGame}
                            className="flex items-center gap-2 px-6 py-2 bg-white text-black rounded-full font-bold hover:scale-105 transition-transform active:scale-95 mx-auto"
                        >
                            <RotateCcw className="w-4 h-4" />
                            RETRY
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};
