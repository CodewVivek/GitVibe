"use client";
import React, { useEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import { X, Trophy, RefreshCw } from 'lucide-react';

interface RetroGameProps {
    onClose: () => void;
    avatarUrl: string;
    username: string;
}

// TYPES
interface GameObject {
    id: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    rotation: number;
    rotationSpeed: number;
    type: 'commit' | 'bug' | 'branch' | 'pr';
    color: string;
    emoji: string;
    score: number;
    sliced: boolean;
}

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    color: string;
    life: number;
    size: number;
}

interface Point {
    x: number;
    y: number;
    life: number;
}

export const RetroGame: React.FC<RetroGameProps> = ({ onClose }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const requestRef = useRef<number>(0);
    const [gameState, setGameState] = useState<'start' | 'playing' | 'gameover'>('start');
    const [score, setScore] = useState(0);
    const [lives, setLives] = useState(3);
    const [shake, setShake] = useState(0); // Screen shake frames

    // Physics
    const GRAVITY = 0.15;
    const CANVAS_WIDTH = 800;
    const CANVAS_HEIGHT = 600;

    useEffect(() => {
        const handleKeys = (e: KeyboardEvent) => {
            if (e.key === 'Escape' || ((e.metaKey || e.ctrlKey) && e.key === 'x')) onClose();
        };
        window.addEventListener('keydown', handleKeys);
        return () => window.removeEventListener('keydown', handleKeys);
    }, [onClose]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // State
        let objects: GameObject[] = [];
        let particles: Particle[] = [];
        let trail: Point[] = [];
        let mouse = { x: 0, y: 0 }; // Removed 'down' state, always active
        let frame = 0;
        let gameLives = 3;
        let gameScore = 0;
        let screenFlash = 0;

        // --- HELPERS ---

        const spawnObject = () => {
            const typeProb = Math.random();
            let type: GameObject['type'] = 'commit';
            let color = '#22c55e'; // Green
            let emoji = '🟢';
            let pt = 10;

            if (typeProb > 0.85) { type = 'bug'; color = '#ef4444'; emoji = '💣'; pt = 0; } // Increased Bomb Rate (15%)
            else if (typeProb > 0.75) { type = 'pr'; color = '#a855f7'; emoji = '📦'; pt = 50; } // PR
            else if (typeProb > 0.6) { type = 'branch'; color = '#eab308'; emoji = '🌿'; pt = 20; } // Branch

            const x = 50 + Math.random() * (CANVAS_WIDTH - 100);

            objects.push({
                id: Math.random(),
                x,
                y: CANVAS_HEIGHT + 50, // Start below
                vx: (Math.random() - 0.5) * 4 + (CANVAS_WIDTH / 2 - x) * 0.015, // Better aiming
                vy: -(12 + Math.random() * 6), // Launch higher/faster
                rotation: 0,
                rotationSpeed: (Math.random() - 0.5) * 0.2,
                type, color, emoji, score: pt,
                sliced: false
            });
        };

        const createExplosion = (x: number, y: number, color: string, count = 10) => {
            for (let i = 0; i < count; i++) {
                particles.push({
                    x, y,
                    vx: (Math.random() - 0.5) * 15, // Faster particles
                    vy: (Math.random() - 0.5) * 15,
                    color,
                    life: 1.0,
                    size: 3 + Math.random() * 5
                });
            }
        };

        const distance = (p1: { x: number, y: number }, p2: { x: number, y: number }) => {
            return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
        };

        // --- LOOP ---
        const update = () => {
            if (gameState !== 'playing') {
                if (gameState === 'start') {
                    ctx.fillStyle = '#0f172a';
                    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
                    ctx.fillStyle = '#fff';
                    ctx.textAlign = 'center';
                    ctx.font = '900 60px sans-serif';
                    ctx.fillText('GITVIBE NINJA', CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 - 20);
                    ctx.font = '20px monospace';
                    ctx.fillStyle = '#94a3b8';
                    ctx.fillText('MOVE to Slice! Avoid Bombs!', CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 20); // Instr updated
                }
                requestRef.current = requestAnimationFrame(update);
                return;
            }

            ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

            // Screen Shake/Flash Logic
            ctx.save();
            if (screenFlash > 0) {
                // Shake transform
                const dx = (Math.random() - 0.5) * 20;
                const dy = (Math.random() - 0.5) * 20;
                ctx.translate(dx, dy);
                screenFlash--;
            }

            // BG
            ctx.fillStyle = '#1e1b4b';
            ctx.fillRect(-20, -20, CANVAS_WIDTH + 40, CANVAS_HEIGHT + 40); // Oversize for shake

            // Spawn
            frame++;
            // Difficulty ramps up
            const spawnRate = Math.max(10, 50 - Math.floor(frame / 200));
            if (frame % spawnRate === 0) spawnObject();

            // 1. UPDATE OBJECTS
            for (let i = objects.length - 1; i >= 0; i--) {
                const o = objects[i];
                o.x += o.vx;
                o.y += o.vy;
                o.vy += GRAVITY;
                o.rotation += o.rotationSpeed;

                // Remove fell off
                if (o.y > CANVAS_HEIGHT + 60) {
                    objects.splice(i, 1);
                    continue;
                }

                // Slice Collision (Always active if moving)
                if (!o.sliced && trail.length > 2) {
                    // Simple distance check to mouse is mostly fine for fast framerates
                    const d = distance({ x: o.x, y: o.y }, mouse);

                    if (d < 50) { // Hit radius
                        // SLICE!
                        o.sliced = true;

                        if (o.type === 'bug') {
                            // BOMB HIT
                            createExplosion(o.x, o.y, '#fff', 50);
                            createExplosion(o.x, o.y, '#f00', 50);
                            createExplosion(o.x, o.y, '#ffa500', 30); // Fire
                            screenFlash = 10; // Trigger Flash/Shake

                            gameLives--;
                            setLives(gameLives);
                            if (gameLives <= 0) setGameState('gameover');
                        } else {
                            // SCORE
                            gameScore += o.score;
                            setScore(gameScore);
                            createExplosion(o.x, o.y, o.color, 15);
                            o.vx *= -1.5; // Push apart harder
                            o.vy -= 2; // Jump up a bit
                        }
                    }
                }

                // Draw
                ctx.save();
                ctx.translate(o.x, o.y);
                ctx.rotate(o.rotation);

                if (o.sliced) {
                    // Draw Split
                    ctx.globalAlpha = 0.5;
                    ctx.fillStyle = o.color;
                    ctx.font = '40px serif';
                    ctx.fillText(o.emoji, -20, 0);
                    ctx.fillText(o.emoji, 20, 0);
                } else {
                    ctx.fillStyle = '#fff';
                    ctx.font = '40px serif';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText(o.emoji, 0, 0);

                    // Bomb PULSE
                    if (o.type === 'bug') {
                        const pulse = 1 + Math.sin(frame * 0.5) * 0.2;
                        ctx.scale(pulse, pulse);
                        ctx.shadowColor = '#f00';
                        ctx.shadowBlur = 30;
                    } else {
                        ctx.shadowColor = o.color;
                        ctx.shadowBlur = 20;
                    }

                    ctx.strokeStyle = o.color;
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.arc(0, 0, 30, 0, Math.PI * 2);
                    ctx.stroke();
                }
                ctx.restore();
            }

            // Remove sliced/dead objects
            objects = objects.filter(o => !(o.sliced && o.y > CANVAS_HEIGHT));


            // 2. PARTICLES
            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;
                p.life -= 0.02;
                if (p.life <= 0) {
                    particles.splice(i, 1);
                } else {
                    ctx.globalAlpha = p.life;
                    ctx.fillStyle = p.color;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.globalAlpha = 1;
                }
            }

            // 3. BLADE TRAIL (Always active)
            trail.push({ x: mouse.x, y: mouse.y, life: 1.0 });
            // Decay trail faster if not moving to avoid clutter? No, time based works.
            for (let i = trail.length - 1; i >= 0; i--) {
                trail[i].life -= 0.15; // Faster decay
                if (trail[i].life <= 0) trail.splice(i, 1);
            }

            // Draw Trail
            if (trail.length > 1) {
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';
                ctx.beginPath();
                ctx.moveTo(trail[0].x, trail[0].y);
                for (let i = 1; i < trail.length; i++) {
                    const p = trail[i];
                    ctx.lineTo(p.x, p.y);
                }
                // Outer Glow
                ctx.shadowColor = '#06b6d4'; // Cyan
                ctx.shadowBlur = 20;
                ctx.strokeStyle = '#fff';
                ctx.lineWidth = 4;
                ctx.stroke();

                // Inner Core
                ctx.shadowBlur = 0;
                ctx.strokeStyle = '#67e8f9';
                ctx.lineWidth = 2;
                ctx.stroke();
            }

            // Flash Effect Overlay
            if (screenFlash > 0) {
                ctx.fillStyle = `rgba(255, 255, 255, ${screenFlash * 0.1})`;
                ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
            }
            ctx.restore(); // Restore from shake

            // UI
            ctx.shadowBlur = 0;
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 24px monospace';
            ctx.textAlign = 'left';
            ctx.fillText(`SCORE: ${gameScore}`, 20, 40);

            // Lives
            ctx.textAlign = 'right';
            const hearts = '❤️'.repeat(Math.max(0, gameLives));
            ctx.fillText(`LIVES: ${hearts}`, CANVAS_WIDTH - 20, 40);

            requestRef.current = requestAnimationFrame(update);
        };

        // INPUT HANDLERS (No click required)
        const updateMouse = (x: number, y: number) => {
            const rect = canvas.getBoundingClientRect();
            const scaleX = CANVAS_WIDTH / rect.width;
            const scaleY = CANVAS_HEIGHT / rect.height;
            mouse.x = (x - rect.left) * scaleX;
            mouse.y = (y - rect.top) * scaleY;
        };

        const onMove = (e: MouseEvent) => updateMouse(e.clientX, e.clientY);

        // Touch defaults
        const onTouchMove = (e: TouchEvent) => {
            e.preventDefault();
            updateMouse(e.touches[0].clientX, e.touches[0].clientY);
        };

        window.addEventListener('mousemove', onMove);
        canvas.addEventListener('touchmove', onTouchMove, { passive: false });

        requestRef.current = requestAnimationFrame(update);

        return () => {
            window.removeEventListener('mousemove', onMove);
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };

    }, [gameState]);

    const handleStart = () => {
        setScore(0);
        setLives(3);
        setGameState('playing');
    };

    // Use Portal to escape parent transforms (e.g. Framer Motion cards)
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        setMounted(true);
        return () => setMounted(false);
    }, []);

    if (!mounted) return null;

    return ReactDOM.createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-4 select-none cursor-crosshair">
            <canvas
                ref={canvasRef}
                width={800}
                height={600}
                className="w-full h-full object-contain bg-[#171717] rounded-lg shadow-2xl border-4 border-slate-800"
                onClick={() => gameState === 'start' && handleStart()}
                onMouseMove={(e) => gameState === 'start' && setTimeout(() => handleStart(), 500)}
            />

            <button
                onClick={onClose}
                className="absolute top-6 right-6 z-50 bg-red-600 hover:bg-red-500 text-white p-3 rounded-full transition-transform hover:rotate-90 shadow-lg"
            >
                <X size={28} />
            </button>

            {gameState === 'gameover' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm animate-in zoom-in fade-in z-50">
                    <Trophy className="w-24 h-24 text-yellow-400 mb-6 animate-pulse" />
                    <h2 className="text-7xl font-black text-white italic mb-2 tracking-tighter drop-shadow-lg">GAME OVER</h2>
                    <p className="text-3xl text-cyan-400 font-mono mb-10">FINAL SCORE: {score}</p>

                    <div className="flex gap-6">
                        <button
                            onClick={handleStart}
                            className="px-10 py-4 bg-green-500 hover:bg-green-400 text-black font-black text-2xl rounded-full transform hover:scale-110 transition-all flex items-center gap-3 shadow-green-500/50 shadow-lg"
                        >
                            <RefreshCw size={28} /> PLAY AGAIN
                        </button>
                        <button
                            onClick={onClose}
                            className="px-10 py-4 bg-slate-700 hover:bg-slate-600 text-white font-bold text-2xl rounded-full transform hover:scale-105 transition-all shadow-lg"
                        >
                            EXIT
                        </button>
                    </div>
                </div>
            )}
        </div>,
        document.body
    );
};
