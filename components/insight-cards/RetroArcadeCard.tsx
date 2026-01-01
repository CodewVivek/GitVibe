"use client";
import React, { useState } from 'react';
import { EnhancedCommitData } from '@/types';
import { RetroGame } from './RetroGame';

interface RetroArcadeCardProps {
    data: EnhancedCommitData;
    username: string;
    date: Date;
}

export const RetroArcadeCard: React.FC<RetroArcadeCardProps> = ({ data, username, date }) => {
    const [showGame, setShowGame] = useState(false);

    // Determine fighter stats
    const power = Math.min(100, data.commitCount * 5);
    // const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    return (
        <>
            {showGame && (
                <RetroGame
                    onClose={() => setShowGame(false)}
                    avatarUrl={data.avatarUrl}
                    username={username}
                />
            )}

            <div
                onClick={() => setShowGame(true)}
                className="w-full h-full bg-slate-900 relative overflow-hidden flex flex-col font-mono select-none border-4 border-slate-700 rounded-xl shadow-2xl cursor-pointer hover:border-yellow-400 hover:scale-[1.02] transition-all group"
            >
                {/* CSS Animation Styles */}
                <style jsx>{`
                    @keyframes bounce {
                        0%, 100% { transform: translateY(0); }
                        50% { transform: translateY(-4px); }
                    }
                    @keyframes float {
                        0%, 100% { transform: translateY(0) rotate(0deg); }
                        50% { transform: translateY(-6px) rotate(2deg); }
                    }
                    @keyframes pulse-glow {
                        0%, 100% { opacity: 0.5; filter: brightness(1); }
                        50% { opacity: 1; filter: brightness(1.5); }
                    }
                    .pixel-art { image-rendering: pixelated; }
                    .animate-bounce-slow { animation: bounce 2s infinite ease-in-out; }
                    .animate-float-fast { animation: float 3s infinite ease-in-out; }
                `}</style>

                {/* Background Layer - Cyber City */}
                <div className="absolute inset-0 z-0 bg-[#1a1b26]">
                    {/* Distant skyline */}
                    <div className="absolute bottom-1/2 left-0 right-0 h-32 bg-purple-900/50"
                        style={{ clipPath: 'polygon(0% 100%, 10% 20%, 20% 80%, 30% 30%, 40% 90%, 50% 10%, 60% 70%, 70% 20%, 80% 80%, 90% 40%, 100% 100%)' }} />
                    {/* Grid Floor */}
                    <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-b from-indigo-900/50 to-black/80">
                        <div className="w-full h-full"
                            style={{
                                backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(236, 72, 153, 0.3) 25%, rgba(236, 72, 153, 0.3) 26%, transparent 27%, transparent 74%, rgba(236, 72, 153, 0.3) 75%, rgba(236, 72, 153, 0.3) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(236, 72, 153, 0.3) 25%, rgba(236, 72, 153, 0.3) 26%, transparent 27%, transparent 74%, rgba(236, 72, 153, 0.3) 75%, rgba(236, 72, 153, 0.3) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(236, 72, 153, 0.3) 25%, rgba(236, 72, 153, 0.3) 26%, transparent 27%, transparent 74%, rgba(236, 72, 153, 0.3) 75%, rgba(236, 72, 153, 0.3) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(236, 72, 153, 0.3) 25%, rgba(236, 72, 153, 0.3) 26%, transparent 27%, transparent 74%, rgba(236, 72, 153, 0.3) 75%, rgba(236, 72, 153, 0.3) 76%, transparent 77%, transparent)',
                                backgroundSize: '30px 30px',
                                transform: 'perspective(150px) rotateX(45deg) scale(2)'
                            }}
                        />
                    </div>
                </div>

                {/* CRT Scanline Overlay */}
                <div className="absolute inset-0 z-50 pointer-events-none opacity-30 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjMDAwIiBzdmc+CjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIvPgo8L3N2Zz4=')] bg-repeat" />

                {/* GAME UI LAYER */}
                <div className="relative z-10 flex flex-col h-full justify-between p-3">

                    {/* HUD: Health Bars */}
                    <div className="flex justify-between items-start w-full gap-2">
                        {/* Player Info */}
                        <div className="flex flex-col w-1/2">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-yellow-400 font-black text-xs tracking-wider shadow-black drop-shadow-md">P1 {username.toUpperCase()}</span>
                            </div>
                            <div className="h-3 w-full bg-red-900 border-2 border-white skew-x-[-15deg] shadow-lg">
                                <div className="h-full bg-gradient-to-r from-yellow-300 to-yellow-500 w-[95%]" />
                            </div>
                        </div>

                        {/* KO Icon */}
                        <div className="absolute top-1 left-1/2 transform -translate-x-1/2 z-20">
                            <span className="text-2xl font-black text-white italic drop-shadow-[2px_2px_0_rgba(255,0,0,1)]">KO</span>
                        </div>

                        {/* Enemy Info */}
                        <div className="flex flex-col items-end w-1/2">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-red-400 font-black text-xs tracking-wider shadow-black drop-shadow-md">BUG_ZILLA</span>
                            </div>
                            <div className="h-3 w-full bg-red-900 border-2 border-white skew-x-[15deg] shadow-lg text-right">
                                <div className="h-full bg-gradient-to-l from-purple-500 to-purple-400 w-[40%]" style={{ marginLeft: '60%' }} />
                            </div>
                        </div>
                    </div>

                    {/* BATTLE SCENE */}
                    <div className="flex-1 flex items-end justify-between px-4 pb-2 relative z-0">
                        {/* Player Sprite */}
                        <div className="relative animate-bounce-slow group-hover:scale-110 transition-transform">
                            <div className="w-20 h-20 border-4 border-white bg-blue-500 shadow-[4px_4px_0_0_rgba(0,0,0,0.5)] overflow-hidden relative">
                                <img src={data.avatarUrl} className="w-full h-full object-cover pixel-art" />
                                {/* Sweat Drop */}
                                <div className="absolute top-0 right-0 text-cyan-300 text-xs animate-float-fast">💧</div>
                            </div>
                            <div className="w-16 h-2 bg-black/50 rounded-[50%] absolute -bottom-1 left-2 blur-sm" />

                            {/* Persistent Play Indicator */}
                            <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-pulse">
                                <div className="bg-yellow-400 text-black text-[10px] font-black px-2 py-0.5 rounded border-2 border-black shadow-sm whitespace-nowrap">
                                    INSERT COIN
                                </div>
                                <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-yellow-400 mt-[-2px]" />
                            </div>
                        </div>

                        {/* Attack Effect (Center) */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10">
                            <div className="text-4xl animate-pulse filter drop-shadow-[0_0_10px_rgba(255,255,0,0.8)]">💥</div>
                            <span className="text-yellow-300 font-black text-sm italic tracking-widest drop-shadow-md whitespace-nowrap">{data.commitCount} HITS!</span>
                        </div>

                        {/* Enemy Sprite */}
                        <div className="relative animate-float-fast delay-75">
                            <div className="w-20 h-20 filter grayscale hue-rotate-90 brightness-75">
                                {/* Make a "Glitchy" container for the enemy */}
                                <div className="w-20 h-20 border-4 border-red-500 bg-red-900 overflow-hidden relative animate-pulse flex items-center justify-center">
                                    <span className="text-3xl">👾</span>
                                </div>
                            </div>
                            <div className="w-16 h-2 bg-black/50 rounded-[50%] absolute -bottom-1 left-2 blur-sm" />
                            {/* Damage Number */}
                            <div className="absolute -top-6 -right-2 text-white font-black text-lg animate-bounce text-shadow-red italic">
                                -{power}
                            </div>
                        </div>
                    </div>

                    {/* BATTLE LOG (Commit List) */}
                    <div className="bg-blue-900/90 border-4 border-white p-2 min-h-[140px] shadow-[0_-4px_0_rgba(0,0,0,0.2)] relative z-20">
                        <div className="absolute top-0 left-0 bg-white text-blue-900 px-2 py-0.5 text-[10px] font-bold uppercase">
                            Battle Log
                        </div>
                        <div className="mt-4 space-y-2 font-mono text-[11px] leading-relaxed">
                            {data.commitCount === 0 ? (
                                <div className="text-center py-4 opacity-70">
                                    <div className="text-red-400 font-bold mb-1 flicker">NO INPUT DETECTED</div>
                                    <div className="text-blue-200 text-[9px]">PLAYER IDLE - REST MODE</div>
                                </div>
                            ) : (
                                data.topMessages.slice(0, 3).map((msg, idx) => (
                                    <div key={idx} className="flex gap-2 text-white items-start">
                                        <span className="text-yellow-300 shrink-0 font-bold mt-0.5">*</span>
                                        <span className="drop-shadow-sm leading-tight">
                                            <span className="text-cyan-300 font-bold">COMMIT</span>: "{msg}"
                                        </span>
                                    </div>
                                ))
                            )}
                        </div>
                        {/* Blinking Cursor */}
                        <div className="mt-1 w-2 h-4 bg-white animate-pulse inline-block align-middle ml-2" />
                    </div>
                </div>
            </div>
        </>
    );
};
