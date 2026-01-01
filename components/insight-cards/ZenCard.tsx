import React from 'react';
import { EnhancedCommitData } from '@/types';
import { Leaf, Wind, Cloud } from 'lucide-react';
import { motion } from 'framer-motion';

interface ZenCardProps {
    data: EnhancedCommitData;
    username: string;
    date: Date;
}

export const ZenCard: React.FC<ZenCardProps> = ({ data, username, date }) => {
    // Determine balance based on stats
    const commitCount = data.commitCount;
    const isHighActivity = commitCount > 10;

    // Generate stones/elements based on repo activity
    const stones = data.repoStats.slice(0, 5).map((repo, i) => ({
        size: Math.max(30, Math.min(80, repo.commits * 5)),
        x: 20 + (i * 15),
        y: 60 + Math.sin(i) * 10,
        rotation: Math.random() * 360
    }));

    return (
        <div className="w-full h-full relative overflow-hidden bg-[#e6e2d3] text-[#4a4a4a] flex flex-col items-center justify-center p-6 font-serif">

            {/* Texture */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/rice-paper.png')] mix-blend-multiply"></div>

            {/* Background Circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border-2 border-[#d3cec0] opacity-50"></div>
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full border border-[#d3cec0] border-dashed opacity-30"
            ></motion.div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center gap-4 py-8">

                {/* Header */}
                <div className="text-center space-y-1">
                    <h2 className="text-2xl font-light tracking-wider uppercase">Balance</h2>
                    <p className="text-[10px] tracking-[0.3em] uppercase opacity-60">Git Harmony</p>
                </div>

                {/* The Garden */}
                <div className="h-32 w-full relative flex items-center justify-center">
                    {stones.map((stone, i) => (
                        <motion.div
                            key={i}
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: i * 0.2, duration: 1 }}
                            style={{
                                width: stone.size,
                                height: stone.size * 0.7,
                                borderRadius: '50% 50% 40% 40% / 60% 60% 40% 40%',
                                rotate: `${stone.rotation}deg`
                            }}
                            className="bg-[#8c887d] shadow-lg absolute opacity-90 backdrop-blur-sm border-t border-white/20"
                        // Simple manual layout logic would go here, for now just centering/stacking for "cairn" look or scattering
                        // For this demo, let's stack them like a cairn
                        >
                            <div className="ml-[10%] mt-[20%] w-[30%] h-[30%] bg-white/10 rounded-full blur-sm"></div>
                        </motion.div>
                    ))}

                    {/* Center Cairn Logic Override */}
                    <div className="flex flex-col items-center -space-y-4">
                        {stones.sort((a, b) => b.size - a.size).map((stone, i) => (
                            <motion.div
                                key={`cairn-${i}`}
                                initial={{ y: -50, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: i * 0.1, type: 'spring' }}
                                style={{
                                    width: stone.size,
                                    height: stone.size * 0.6,
                                    borderRadius: '50% 50% 40% 40% / 60% 60% 40% 40%',
                                }}
                                className="bg-[#757166] shadow-[0_4px_10px_rgba(0,0,0,0.1)] relative"
                            >
                                <div className="absolute inset-0 bg-gradient-to-tr from-black/10 to-transparent"></div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Stats */}
                <div className="text-center space-y-2">
                    <div className="flex items-center gap-2 justify-center text-sm opacity-80">
                        <Leaf className="w-4 h-4" />
                        <span>{commitCount} ripples today</span>
                    </div>
                    <p className="text-xs italic opacity-50 max-w-[200px] leading-relaxed">
                        "Your code flows like water, shaping the digital stone."
                    </p>
                </div>

            </div>

            {/* Kanji/Decor */}
            <div className="absolute bottom-4 right-6 text-4xl opacity-10 font-black select-none pointer-events-none">
                道
            </div>

        </div>
    );
};
