"use client";
import React from 'react';
import { EnhancedCommitData } from '@/types';

interface ComicBookCardProps {
    data: EnhancedCommitData;
    username: string;
    date: Date;
}

export const ComicBookCard: React.FC<ComicBookCardProps> = ({ data, username, date }) => {
    const primaryRepo = data.repoStats[0];
    const repoName = primaryRepo ? (primaryRepo.name.split('/').pop() || 'Mission Control') : 'Mission Control';

    // Force strict 50:50 ratio (Responsive Stack)
    return (
        <div className="w-full h-full bg-white border-[6px] border-black rounded-xl relative overflow-hidden flex flex-col sm:flex-row font-sans select-none">
            {/* Halftone Pattern Overlay */}
            <div
                className="absolute inset-0 opacity-10 pointer-events-none z-0"
                style={{
                    backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
                    backgroundSize: '4px 4px'
                }}
            />

            <div className="w-full h-1/2 sm:w-1/2 sm:h-full flex flex-col p-2 relative border-b-4 sm:border-b-0 sm:border-r-4 border-black bg-white/50">

                {/* Header Title */}
                <div className="relative z-10 bg-white border-b-4 border-black p-1 text-center transform -skew-x-6 mb-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <h2 className="text-base sm:text-xl font-black italic tracking-tighter text-black uppercase transform skew-x-6">
                        DEV HERO
                    </h2>
                </div>

                {/* Hero Layout */}
                <div className="flex-1 flex flex-col items-center justify-center gap-2">

                    {/* Avatar & Bubble */}
                    <div className="relative w-24 h-24 sm:w-32 sm:h-32">
                        <div className="absolute inset-0 border-4 border-black bg-gray-200 transform rotate-1 overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                            <img
                                src={data.avatarUrl}
                                alt="Hero"
                                className="w-full h-full object-cover grayscale contrast-125"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent mix-blend-multiply" />
                        </div>
                        {/* Speech Bubble */}
                        <div className="absolute -top-2 -right-4 bg-white border-4 border-black p-1 rounded-full rounded-bl-none z-20 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] max-w-[80px]">
                            <p className="text-[8px] font-bold leading-tight uppercase text-black">
                                I shipped!
                            </p>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="w-full grid grid-cols-2 gap-2 px-2">
                        <div className="border-4 border-black bg-yellow-400 p-1 transform -rotate-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-center">
                            <span className="block text-[8px] font-bold uppercase border-b-2 border-black mb-0.5 text-black">Lvl</span>
                            <span className="block text-xl font-black text-black leading-none">{data.commitCount}</span>
                        </div>

                        <div className="border-4 border-black bg-cyan-400 p-1 transform rotate-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-center">
                            <span className="block text-[8px] font-bold uppercase border-b-2 border-black mb-0.5 text-black">XP</span>
                            <span className="block text-xl font-black text-black leading-none whitespace-nowrap">{data.estimatedTimeSpent}h</span>
                        </div>
                    </div>

                    {/* Power Level */}
                    <div className="w-full px-4">
                        <div className="bg-red-500 border-4 border-black p-1 transform rotate-0 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] relative z-20">
                            <span className="block text-[8px] font-bold uppercase text-yellow-300 text-center leading-none">Power Lvl</span>
                            <span className="block text-2xl font-black italic tracking-tighter text-white text-center leading-none">
                                {Math.min(999, data.linesAdded + data.commitCount * 10)}
                            </span>
                        </div>
                    </div>

                </div>
            </div>

            {/* RIGHT SIDE: Story & Details (50%) */}
            <div className="w-full h-1/2 sm:w-1/2 sm:h-full flex flex-col relative bg-white border-l-0 sm:border-l-4 border-black">

                {/* Caption Box */}
                <div className="bg-yellow-300 border-b-4 border-black p-2 shadow-sm relative z-20">
                    <p className="text-[10px] font-bold uppercase tracking-widest italic truncate text-black">
                        MEANWHILE, IN {repoName.toUpperCase()}...
                    </p>
                </div>

                {/* Comic Panels (Commits) */}
                <div className="p-2 bg-white relative flex-1 overflow-hidden">
                    {/* Halftone BG (Right side) */}
                    <div className="absolute inset-0 opacity-5 pointer-events-none"
                        style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '8px 8px' }}
                    />

                    <div className="relative z-10 space-y-2 h-full overflow-y-auto pr-1">
                        {data.commitCount === 0 ? (
                            <div className="flex flex-col items-center justify-center h-full text-center border-[2px] border-black bg-white p-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rotate-1">
                                <span className="text-2xl mb-2">☕</span>
                                <p className="text-[10px] font-black uppercase text-black">
                                    ALL QUIET ON THE FRONT...
                                </p>
                                <p className="text-[8px] font-bold text-gray-500 mt-1 uppercase">
                                    HERO IS RECHARGING
                                </p>
                            </div>
                        ) : (
                            data.topMessages.slice(0, 3).map((msg, idx) => (
                                <div key={idx} className="flex items-start gap-1.5 group">
                                    <span className={`flex-shrink-0 text-lg filter drop-shadow-sm ${idx === 0 ? 'text-red-600' : idx === 1 ? 'text-blue-600' : 'text-purple-600'}`}>
                                        {idx === 0 ? '💥' : idx === 1 ? '⚡' : '🗯️'}
                                    </span>
                                    <div className={`border-[2px] border-black bg-white p-1.5 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] rounded-md ${idx % 2 === 0 ? '-rotate-1' : 'rotate-1'} flex-1 transform group-hover:scale-[1.02] transition-transform`}>
                                        <p className="text-[9px] font-black uppercase leading-tight text-black tracking-tight line-clamp-2">
                                            {msg}
                                        </p>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Footer Info */}
                <div className="border-t-4 border-black bg-yellow-400 p-1.5 flex justify-between items-center mt-auto relative z-20">
                    <span className="text-[8px] font-black uppercase text-black">ISSUE #{data.commitCount}</span>
                    <span className="text-[8px] font-black uppercase text-black">VOL. {data.estimatedTimeSpent}h</span>
                </div>
            </div>
        </div>
    );
};
