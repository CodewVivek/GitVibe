import React from 'react';
import { EnhancedCommitData } from '@/types';
import { Zap, Skull, Crosshair } from 'lucide-react';

interface CartoonCardProps {
    data: EnhancedCommitData;
    username: string;
    date: Date;
}

export const CartoonCard: React.FC<CartoonCardProps> = ({ data, username, date }) => {
    return (
        <div className="w-full h-full bg-[#ffcc00] p-4 font-black text-black overflow-hidden relative" style={{ fontFamily: '"Comic Sans MS", "Chalkboard SE", sans-serif' }}>

            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(black 2px, transparent 2px)', backgroundSize: '20px 20px' }}></div>

            <div className="w-full h-full border-4 border-black bg-white shadow-[8px_8px_0px_rgba(0,0,0,1)] relative flex flex-col p-4 transform rotate-1">

                {/* Header */}
                <div className="absolute -top-6 -left-6 bg-[#ff0055] text-white px-8 py-2 border-4 border-black transform -rotate-6 shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                    <h1 className="text-2xl uppercase tracking-tighter">GIT-O-RAMA!</h1>
                </div>

                {/* Avatar with Speed Lines */}
                <div className="mt-8 flex justify-center relative">
                    <div className="w-32 h-32 border-4 border-black rounded-full overflow-hidden bg-[#00ccff] relative z-10">
                        <img src={data.avatarUrl} className="w-full h-full object-cover contrast-125 saturate-150" />
                    </div>
                    {/* Speed Lines */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[20px] bg-black -rotate-45 z-0"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[20px] bg-black rotate-45 z-0"></div>
                </div>

                {/* Speech Bubble */}
                <div className="absolute top-16 right-0 bg-white border-4 border-black px-4 py-2 rounded-2xl rounded-bl-none transform rotate-3 shadow-[4px_4px_0px_rgba(0,0,0,1)] z-20">
                    <p className="text-sm leading-tight uppercase text-center">
                        {data.commitCount > 0 ? "KABOOM! 💥" : "ZZZ... 😴"}
                    </p>
                </div>

                {/* Stats Section */}
                <div className="mt-auto space-y-3">
                    <div className="bg-[#00ccff] border-4 border-black p-2 transform -rotate-1 shadow-[4px_4px_0px_rgba(0,0,0,1)] flex justify-between items-center">
                        <span className="uppercase text-sm">Damage Done</span>
                        <div className="flex items-center gap-1 font-mono text-xl">
                            <Crosshair className="w-5 h-5 fill-black" />
                            <span>{data.commitCount}</span>
                        </div>
                    </div>

                    <div className="bg-[#ccff00] border-4 border-black p-2 transform rotate-1 shadow-[4px_4px_0px_rgba(0,0,0,1)] flex justify-between items-center">
                        <span className="uppercase text-sm">Power Level</span>
                        <div className="flex items-center gap-1 font-mono text-xl">
                            <Zap className="w-5 h-5 fill-black" />
                            <span>OVER 9000</span>
                        </div>
                    </div>
                </div>

                {/* Corner Decoration */}
                <div className="absolute bottom-2 right-2 opacity-20">
                    <Skull className="w-12 h-12" />
                </div>

            </div>
        </div>
    );
};
