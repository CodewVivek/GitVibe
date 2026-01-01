import React from 'react';
import { EnhancedCommitData } from '@/types';
import { Star } from 'lucide-react';

interface WantedCardProps {
    data: EnhancedCommitData;
    username: string;
    date: Date;
}

export const WantedCard: React.FC<WantedCardProps> = ({ data, username, date }) => {
    // Bounty based on activity
    const bounty = (data.commitCount * 1000).toLocaleString();

    return (
        <div className="w-full h-full p-4 bg-[#2b2520] flex items-center justify-center">
            {/* Paper Container */}
            <div className="relative w-full h-full bg-[#f4e4bc] text-[#4a3b2a] flex flex-col items-center p-4 shadow-xl rotate-1">

                {/* Filters/Texture */}
                <div className="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/paper.png')] pointer-events-none mix-blend-multiply"></div>
                <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(74,59,42,0.4)] pointer-events-none"></div>

                {/* Content */}
                <div className="relative z-10 w-full h-full border-4 border-[#4a3b2a] p-2 flex flex-col items-center justify-between">

                    {/* Header */}
                    <div className="text-center space-y-1 w-full border-b-2 border-[#4a3b2a] pb-2">
                        <h1 className="text-4xl font-black uppercase tracking-widest scale-y-125 pt-2">WANTED</h1>
                        <p className="text-xs uppercase font-bold tracking-[0.5em]">Dead or Alive</p>
                    </div>

                    {/* Image Area */}
                    <div className="flex-1 w-full flex items-center justify-center p-4">
                        <div className="relative w-48 h-48 bg-[#d6cba0] border-2 border-[#4a3b2a] shadow-inner overflow-hidden grayscale contrast-125 sepia">
                            <img src={data.avatarUrl} className="w-full h-full object-cover opacity-90" />
                            <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]"></div>
                        </div>
                    </div>

                    {/* Details */}
                    <div className="text-center space-y-2 pb-4">
                        <h2 className="text-2xl font-bold uppercase font-serif">{username}</h2>
                        <div className="text-xs font-bold uppercase tracking-wide">
                            <p>For Crimes of Excessive Coding</p>
                            <p>Last Seen Pushing To Main</p>
                        </div>
                    </div>

                    {/* Bounty */}
                    <div className="w-full border-t-2 border-[#4a3b2a] pt-2 text-center">
                        <div className="flex items-center justify-center gap-2">
                            <Star className="w-5 h-5 fill-[#4a3b2a]" />
                            <span className="text-3xl font-black tracking-tighter">${bounty}</span>
                            <Star className="w-5 h-5 fill-[#4a3b2a]" />
                        </div>
                        <p className="text-[10px] uppercase font-bold mt-1">Reward</p>
                    </div>

                </div>

                {/* Nail */}
                <div className="absolute top-2 w-3 h-3 rounded-full bg-[#1a1510] shadow-sm"></div>
            </div>
        </div>
    );
};
