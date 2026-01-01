import React from 'react';
import { EnhancedCommitData } from '@/types';
import { QrCode, Wifi, Battery, Fingerprint } from 'lucide-react';

interface HoloCardProps {
    data: EnhancedCommitData;
    username: string;
    date: Date;
}

export const HoloCard: React.FC<HoloCardProps> = ({ data, username, date }) => {
    return (
        <div className="w-full h-full bg-black relative overflow-hidden p-6 flex items-center justify-center font-mono">

            {/* Holographic gradients */}
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 via-transparent to-pink-500/20"></div>
            <div className="absolute top-0 left-0 w-full h-[2px] bg-cyan-400 opacity-50 animate-[scanlines_4s_linear_infinite]"></div>

            {/* The Card */}
            <div className="relative z-10 w-full h-full max-h-[220px] rounded-xl border border-white/20 bg-white/5 backdrop-blur-md flex flex-col p-4 shadow-[0_0_30px_rgba(0,255,255,0.1)]">

                {/* Header */}
                <div className="flex justify-between items-start mb-4">
                    <div className="flex gap-2 items-center">
                        <div className="w-8 h-8 rounded bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-cyan-400">
                            <Fingerprint className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-[10px] uppercase text-cyan-400 tracking-widest leading-none">Identity</h2>
                            <h1 className="text-white font-bold tracking-wider">CITIZEN</h1>
                        </div>
                    </div>
                    <div className="flex gap-2 text-pink-500">
                        <Wifi className="w-4 h-4" />
                        <Battery className="w-4 h-4" />
                    </div>
                </div>

                {/* Body */}
                <div className="flex gap-4">
                    {/* Avatar with glitch effect */}
                    <div className="relative w-20 h-24 flex-shrink-0">
                        <img src={data.avatarUrl} className="w-full h-full object-cover rounded border border-white/30 grayscale contrast-125" />
                        <div className="absolute inset-0 bg-cyan-500/20 mix-blend-overlay"></div>
                        <div className="absolute top-0 left-0 right-0 h-[2px] bg-white/50 animate-pulse"></div>
                    </div>

                    {/* Data Fields */}
                    <div className="flex-1 space-y-3">
                        <div>
                            <label className="text-[8px] uppercase text-white/40 block">Subject Name</label>
                            <span className="text-sm font-bold text-white tracking-wider">{username.toUpperCase()}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <div>
                                <label className="text-[8px] uppercase text-white/40 block">Clearance</label>
                                <span className="text-xs text-pink-400 font-bold">LVL.{Math.floor(data.commitCount / 10)}</span>
                            </div>
                            <div>
                                <label className="text-[8px] uppercase text-white/40 block">Origin</label>
                                <span className="text-xs text-cyan-400 font-bold">EARTH-616</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer / Code */}
                <div className="mt-auto pt-3 border-t border-white/10 flex justify-between items-end">
                    <div className="text-[8px] text-white/30 space-y-0.5">
                        <p>ID: {data.commitCount.toString(16).toUpperCase()}-X</p>
                        <p>EXP: {date.toLocaleDateString()}</p>
                    </div>
                    <QrCode className="w-8 h-8 text-white/80" />
                </div>

                {/* Glitch Overlay */}
                <div className="absolute inset-0 bg-noise opacity-[0.05] pointer-events-none"></div>

            </div>
        </div>
    );
};
