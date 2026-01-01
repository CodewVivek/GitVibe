import React from 'react';
import { motion } from 'framer-motion';
import { EnhancedCommitData } from '@/types';
import { Trophy, Star, GitCommit } from 'lucide-react';

interface TrophyCardProps {
    data: EnhancedCommitData;
    username: string;
    date: Date;
}

export const TrophyCard: React.FC<TrophyCardProps> = ({ data }) => {
    const topRepo = data.repoStats && data.repoStats.length > 0 ? data.repoStats[0] : { name: 'No Data', commits: 0 };
    const repoName = topRepo.name.split('/').pop() || topRepo.name;

    return (
        <div className="w-full h-full bg-[#1c1917] relative overflow-hidden flex flex-col items-center justify-center font-sans text-white border border-white/5 shadow-2xl">
            {/* Animated Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-purple-500/10" />

            {/* Winning Spotlight (Static & Clean) */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[conic-gradient(from_0deg_at_50%_0%,transparent_45deg,rgba(255,215,0,0.05)_50deg,transparent_55deg)] pointer-events-none" />

            <div className="absolute top-6 uppercase tracking-[0.2em] text-[10px] font-bold text-amber-500/80 z-20">
                Most Active Repository
            </div>

            {/* The Trophy Container */}
            <div className="relative z-10 flex flex-col items-center">
                {/* Floating Trophy */}
                <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                        type: "spring",
                        stiffness: 200,
                        damping: 20,
                        delay: 0.1
                    }}
                >
                    <motion.div
                        animate={{ y: [-4, 4, -4] }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="relative"
                    >
                        {/* Glow Behind */}
                        <div className="absolute inset-0 bg-amber-500/20 blur-3xl rounded-full scale-150" />

                        <Trophy
                            className="w-32 h-32 text-amber-400 drop-shadow-[0_0_15px_rgba(245,158,11,0.4)]"
                            strokeWidth={1.5}
                        />
                    </motion.div>
                </motion.div>

                {/* Particles/Stars */}
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{
                            opacity: [0, 1, 0],
                            scale: [0, 1, 0],
                            x: Math.random() * 100 - 50,
                            y: Math.random() * 100 - 50,
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                            repeatDelay: Math.random()
                        }}
                        style={{ top: '30%', left: '50%' }}
                    >
                        <Star className="w-4 h-4 text-yellow-200 fill-yellow-200" />
                    </motion.div>
                ))}

                {/* Pedestal Content */}
                <motion.div
                    className="mt-8 text-center"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6 }}
                >
                    <h2 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-b from-white via-amber-100 to-amber-500 truncate max-w-[280px] leading-tight mb-2 drop-shadow-sm">
                        {repoName}
                    </h2>

                    <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-900/40 to-amber-900/60 pl-3 pr-4 py-1.5 rounded-full border border-amber-500/20 backdrop-blur-sm">
                        <div className="bg-amber-500 rounded-full p-1">
                            <GitCommit className="w-3 h-3 text-black" />
                        </div>
                        <span className="text-sm font-bold text-amber-100 tracking-wide">{topRepo.commits} Commits</span>
                    </div>
                </motion.div>
            </div>

            {/* Reflective Floor */}
            <div className="absolute bottom-0 w-full h-1/3 bg-gradient-to-t from-amber-900/10 to-transparent" />
        </div>
    );
};
