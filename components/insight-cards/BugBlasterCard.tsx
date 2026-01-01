import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { EnhancedCommitData } from '@/types';
import { Bug, Rocket, Zap, Play, RotateCcw } from 'lucide-react';

interface BugBlasterCardProps {
    data: EnhancedCommitData;
    username: string;
    date: Date;
}

type Entity = { id: number, x: number, y: number };

const GAME_WIDTH = 300;
const GAME_HEIGHT = 280;
const PLAYER_SIZE = 24;
const BUG_SIZE = 20;

export const BugBlasterCard: React.FC<BugBlasterCardProps> = ({ data, username }) => {
    const [gameState, setGameState] = useState<'IDLE' | 'PLAYING' | 'GAMEOVER'>('IDLE');
    const [score, setScore] = useState(0);
    const [scale, setScale] = useState(1);
    const containerRef = useRef<HTMLDivElement>(null);

    // Responsive Scaling
    useEffect(() => {
        const updateScale = () => {
            if (containerRef.current) {
                const { clientWidth, clientHeight } = containerRef.current;

                // Allow some vertical padding for UI (HUD + Footer)
                // Roughly 80px is used by HUD/Footer
                const availableHeight = clientHeight - 80;

                const scaleX = clientWidth / GAME_WIDTH;
                const scaleY = availableHeight / GAME_HEIGHT;

                // Use the smaller scale to ensure it fits (contain)
                setScale(Math.min(scaleX, scaleY, 1.5));
            }
        };

        window.addEventListener('resize', updateScale);
        updateScale(); // Initial
        setTimeout(updateScale, 100);

        return () => window.removeEventListener('resize', updateScale);
    }, []);

    const [playerX, setPlayerX] = useState(GAME_WIDTH / 2);
    const [bullets, setBullets] = useState<Entity[]>([]);
    const [bugs, setBugs] = useState<Entity[]>([]);

    // Refs for game loop access without dependency stale closures
    const stateRef = useRef({ playerX: GAME_WIDTH / 2, bullets: [] as Entity[], bugs: [] as Entity[], score: 0 });
    const keysRef = useRef<{ [key: string]: boolean }>({});
    const requestRef = useRef<number>(0);
    const lastBugSpawn = useRef(0);
    const lastShot = useRef(0);

    // Keyboard Input
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (gameState !== 'PLAYING') return;
            keysRef.current[e.code] = true;
            if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'Space'].includes(e.code)) e.preventDefault();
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

    // Touch / Mouse Follow Logic
    const handlePointerMove = (e: React.PointerEvent) => {
        if (gameState !== 'PLAYING') return;
        // Calculate X relative to the card center/width
        // Calculate X relative to the card center/width
        const rect = e.currentTarget.getBoundingClientRect();

        // Input x relative to element
        const x = e.clientX - rect.left;

        // Note: The visual element is scaled by `scale`, but the mouse event is on the full container.
        // We need to map the full container width back to the GAME_WIDTH space if the layout was filling the container.
        // But our layout centers a scaled box.

        // Simpler approach: Map mouse X percentage to GAME_WIDTH X percentage
        const xPercent = x / rect.width;
        const gameX = xPercent * GAME_WIDTH;

        stateRef.current.playerX = Math.max(PLAYER_SIZE, Math.min(GAME_WIDTH - PLAYER_SIZE, gameX));
    };

    const handlePointerDown = (e: React.PointerEvent) => {
        // Stop swipe propagation
        e.stopPropagation();

        if (gameState !== 'PLAYING') return;
        // Tap to shoot
        shoot();
    };

    const shoot = () => {
        const now = performance.now();
        if (now - lastShot.current > 250) { // Fire rate limit 250ms
            stateRef.current.bullets.push({
                id: Date.now(),
                x: stateRef.current.playerX,
                y: GAME_HEIGHT - 30
            });
            lastShot.current = now;
        }
    };

    const startGame = () => {
        stateRef.current = { playerX: GAME_WIDTH / 2, bullets: [], bugs: [], score: 0 };
        keysRef.current = {};
        setScore(0);
        setPlayerX(GAME_WIDTH / 2);
        setBullets([]);
        setBugs([]);
        setGameState('PLAYING');
        lastBugSpawn.current = performance.now();
        requestRef.current = requestAnimationFrame(gameLoop);
    };

    const gameLoop = (time: number) => {
        const { bullets, bugs, score } = stateRef.current;
        let { playerX } = stateRef.current;

        // 1. Handle Keyboard Movement (Smooth)
        if (keysRef.current['ArrowLeft']) playerX -= 5;
        if (keysRef.current['ArrowRight']) playerX += 5;

        // Clamp
        playerX = Math.max(PLAYER_SIZE, Math.min(GAME_WIDTH - PLAYER_SIZE, playerX));
        stateRef.current.playerX = playerX;

        // Auto-shoot (Always active)
        shoot();

        // 2. Move Bullets
        const nextBullets = bullets
            .map(b => ({ ...b, y: b.y - 7 }))
            .filter(b => b.y > 0);

        // Difficulty Scaling
        // Speed increases by 20% every 100 points
        const speedMultiplier = 1 + (Math.floor(score / 100) * 0.2);
        const currentBugSpeed = 1.5 * speedMultiplier;

        // Spawn rate decreases (faster) by 100ms every 100 points, capped at 300ms
        const spawnDelay = Math.max(300, 800 - (Math.floor(score / 100) * 100));

        // 3. Spawn Bugs
        if (time - lastBugSpawn.current > spawnDelay) {
            bugs.push({
                id: Math.random(),
                x: Math.random() * (GAME_WIDTH - BUG_SIZE * 2) + BUG_SIZE,
                y: 0
            });
            lastBugSpawn.current = time;
        }

        // 4. Move Bugs
        const nextBugs = bugs.map(b => ({ ...b, y: b.y + currentBugSpeed }));

        // 5. Collision Detection
        const hitBugIds = new Set<number>();
        const hitBulletIds = new Set<number>();

        nextBullets.forEach(bt => {
            nextBugs.forEach(bg => {
                const dist = Math.hypot(bt.x - bg.x, bt.y - bg.y);
                if (dist < 20) {
                    hitBugIds.add(bg.id);
                    hitBulletIds.add(bt.id);
                }
            });
        });

        // Update Score
        if (hitBugIds.size > 0) {
            stateRef.current.score += hitBugIds.size * 10;
            setScore(stateRef.current.score);
        }

        // Filter out dead entities
        stateRef.current.bullets = nextBullets.filter(b => !hitBulletIds.has(b.id));
        stateRef.current.bugs = nextBugs.filter(b => !hitBugIds.has(b.id));

        // 6. Check Game Over
        if (nextBugs.some(b => b.y > GAME_HEIGHT - 20)) {
            setGameState('GAMEOVER');
            return;
        }

        // Trigger Render Updates
        setPlayerX(playerX);
        setBullets([...stateRef.current.bullets]);
        setBugs([...stateRef.current.bugs]);

        requestRef.current = requestAnimationFrame(gameLoop);
    };

    useEffect(() => {
        return () => cancelAnimationFrame(requestRef.current!);
    }, []);

    return (
        <div
            ref={containerRef}
            className="w-full h-full bg-[#0a0a0a] relative flex flex-col items-center justify-between p-4 overflow-hidden select-none touch-none"
            onPointerMove={handlePointerMove}
            onPointerDown={handlePointerDown}
        >

            {/* Stars Background */}
            <div className="absolute inset-0 z-0">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute bg-white rounded-full opacity-50"
                        style={{
                            width: Math.random() * 2, height: Math.random() * 2,
                            top: Math.random() * 100 + '%', left: Math.random() * 100 + '%'
                        }}
                    />
                ))}
            </div>

            {/* HUD */}
            {gameState === 'PLAYING' && (
                <div className="relative z-10 w-full flex justify-between font-mono text-cyan-400 text-sm border-b border-cyan-900/50 pb-2">
                    <span className="flex items-center gap-1"><Rocket className="w-3 h-3" /> DEFEND_REPO</span>
                    <span>SCORE: {score.toString().padStart(4, '0')}</span>
                </div>
            )}

            {/* Game Area Container (Centering Wrapper) */}
            <div className="relative flex-1 w-full flex items-center justify-center overflow-hidden">
                <div
                    style={{
                        transform: `scale(${scale})`,
                        width: GAME_WIDTH,
                        height: GAME_HEIGHT,
                        transformOrigin: 'center center'
                    }}
                    className="relative border border-cyan-900/30 bg-black/50 rounded-lg overflow-hidden shrink-0"
                >

                    {/* Player */}
                    {gameState !== 'IDLE' && (
                        <div
                            className="absolute bottom-4 -ml-3 text-cyan-300 transition-transform will-change-transform"
                            style={{ left: playerX }}
                        >
                            <Rocket className="w-6 h-6 fill-cyan-900" />
                        </div>
                    )}

                    {/* Bullets */}
                    {bullets.map(b => (
                        <div
                            key={b.id}
                            className="absolute w-1 h-3 bg-yellow-300 shadow-[0_0_5px_yellow]"
                            style={{ left: b.x, top: b.y }}
                        />
                    ))}

                    {/* Enemies */}
                    {bugs.map(b => (
                        <div
                            key={b.id}
                            className="absolute w-5 h-5 text-red-500 animate-pulse"
                            style={{ left: b.x - 10, top: b.y }}
                        >
                            <Bug className="w-full h-full fill-red-900/50" />
                        </div>
                    ))}

                    {/* Start Screen */}
                    {gameState === 'IDLE' && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0a0a0a] z-20">
                            {/* Starfield & Glow */}
                            <div className="absolute inset-0 pointer-events-none">
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-cyan-500/5 blur-[80px]" />
                            </div>

                            <div className="relative z-10 flex flex-col items-center p-6 text-center">
                                <motion.div
                                    initial={{ y: -20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    className="mb-8 p-6 bg-black border-2 border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.3)] relative overflow-hidden"
                                >
                                    {/* Scanlines on the box */}
                                    <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] pointer-events-none" />

                                    <div className="flex justify-center gap-4 mb-3 animate-pulse">
                                        <Bug className="w-8 h-8 text-red-500" />
                                        <Rocket className="w-8 h-8 text-cyan-400" />
                                        <Bug className="w-8 h-8 text-purple-500" />
                                    </div>
                                    <h2 className="text-3xl font-black tracking-tighter text-white italic">BUG BLASTER</h2>
                                    <p className="text-[10px] text-cyan-400 font-bold tracking-[0.4em] uppercase mt-2">DEFEND YOUR REPO</p>
                                </motion.div>

                                <div className="grid grid-cols-2 gap-4 w-full mb-8">
                                    <div className="bg-white/5 p-2 rounded border border-white/10 flex flex-col items-center">
                                        <div className="w-8 h-8 rounded-full border border-cyan-500 overflow-hidden mb-1">
                                            <img src={data.avatarUrl} className="w-full h-full object-cover" alt={username} />
                                        </div>
                                        <p className="text-[8px] text-white font-bold truncate max-w-[60px] uppercase">{username}</p>
                                    </div>
                                    <div className="bg-white/5 p-2 rounded border border-white/10">
                                        <p className="text-[8px] text-neutral-500 mb-1">MISSION</p>
                                        <p className="text-[10px] text-white font-bold">CLEAR BUGS</p>
                                    </div>
                                </div>

                                <button
                                    onClick={(e) => { e.stopPropagation(); startGame(); }}
                                    className="bg-cyan-600 hover:bg-cyan-500 text-white px-10 py-3 rounded font-bold transition-all shadow-[0_0_20px_rgba(8,145,178,0.4)] flex items-center gap-3 border border-cyan-400/30 hover:scale-105 active:scale-95"
                                >
                                    <Play className="w-5 h-5 fill-white" /> DEPLOY
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Game Over Screen */}
                    {gameState === 'GAMEOVER' && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-red-900/80 backdrop-blur-md z-20 pointer-events-auto">
                            <div className="text-white font-black text-3xl mb-1">PROD DOWN!</div>
                            <div className="text-white/80 font-mono mb-6">BUGS REACHED PRODUCTION</div>

                            <div className="bg-black/40 p-4 rounded-lg mb-6 border border-white/10 text-center w-48">
                                <div className="text-xs text-white/50 uppercase">Final Score</div>
                                <div className="text-3xl font-mono text-yellow-400 font-bold">{score}</div>
                            </div>

                            <button
                                onClick={(e) => { e.stopPropagation(); startGame(); }}
                                className="bg-white text-red-600 hover:bg-gray-100 px-6 py-2 rounded font-bold transition-all flex items-center gap-2"
                            >
                                <RotateCcw className="w-4 h-4" /> ROLLBACK
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Controls Hint */}
            <div className="relative z-10 w-full flex justify-center gap-4 text-[10px] text-white/30 font-mono mt-2">
                <span>[←][→] MOVE / DRAG</span>
                <span>[SPACE] SHOOT</span>
            </div>

        </div>
    );
};
