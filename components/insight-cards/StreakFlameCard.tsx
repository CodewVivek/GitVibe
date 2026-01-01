import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { EnhancedCommitData } from '@/types';
import { Flame } from 'lucide-react';

interface StreakFlameCardProps {
    data: EnhancedCommitData;
    username: string;
    date: Date;
}

export const StreakFlameCard: React.FC<StreakFlameCardProps> = ({ data, username }) => {
    const streak = data.currentStreak || 0;
    const controls = useAnimation();

    useEffect(() => {
        controls.start({
            scale: [1, 1.1, 1],
            opacity: [0.8, 1, 0.8],
            transition: {
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
            }
        });
    }, [controls]);

    // Dynamic Intensity
    const isFire = streak > 3;
    const isGodMode = streak > 10;

    const flameColor = isGodMode ? 'text-blue-500' : isFire ? 'text-orange-500' : 'text-yellow-500';
    const flameGradient = isGodMode
        ? 'from-blue-600 to-cyan-400'
        : isFire
            ? 'from-red-600 to-orange-400'
            : 'from-orange-400 to-yellow-300';

    const message = isGodMode ? "UNSTOPPABLE FORCE!" : isFire ? "YOU'RE ON FIRE!" : "KEEP IT LIT!";

    return (
        <div className="w-full h-full bg-[#050505] relative overflow-hidden flex flex-col items-center justify-center font-sans text-white border border-white/10 shadow-2xl">
            {/* Deep Fiery Glow */}
            <div className={`absolute inset-0 bg-gradient-to-t ${flameGradient} opacity-[0.07] pointer-events-none`} />

            {/* Center Aura */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] pointer-events-none">
                <div className={`w-full h-full rounded-full bg-gradient-to-r ${flameGradient} opacity-20 blur-[100px] animate-pulse`} />
            </div>

            {/* Title */}
            <div className="absolute top-6 uppercase tracking-[0.3em] text-[9px] font-black text-white/30 z-20">
                Streak Status
            </div>

            {/* Flame Animation */}
            <div className="relative z-10 flex flex-col items-center mt-2">
                <motion.div animate={controls} className="relative">
                    {/* Core Flame */}
                    <Flame
                        className={`w-28 h-28 ${flameColor} drop-shadow-[0_0_25px_rgba(255,100,0,0.3)] filter contrast-125 saturate-150`}
                        strokeWidth={1.5}
                    />
                    {/* Inner White Hot Core */}
                    <motion.div
                        className="absolute bottom-3 left-1/2 -translate-x-1/2 w-8 h-12 bg-white rounded-full blur-lg mix-blend-overlay"
                        animate={{ height: [30, 50, 30], opacity: [0.6, 0.9, 0.6] }}
                        transition={{ duration: 0.6, repeat: Infinity, repeatType: "reverse" }}
                    />
                </motion.div>

                {/* Score */}
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="mt-6 text-center"
                >
                    <div className="text-7xl font-sans font-black text-white tracking-tighter drop-shadow-sm">
                        {streak}
                    </div>
                    <div className="text-[10px] font-bold text-neutral-500 uppercase tracking-[0.3em] pl-1">
                        DAYS
                    </div>
                </motion.div>
            </div>

            {/* Motivational Text */}
            <div className="absolute bottom-8 px-5 py-2 bg-white/5 backdrop-blur-md rounded-full border border-white/5">
                <span className={`text-xs font-bold tracking-wider ${flameColor}`}>{message}</span>
            </div>

            {/* Particles */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(8)].map((_, i) => (
                    <motion.div
                        key={i}
                        className={`absolute w-1 h-1 rounded-full ${isGodMode ? 'bg-cyan-200' : 'bg-orange-200'} opacity-70`}
                        initial={{
                            bottom: -10,
                            left: `${Math.random() * 100}%`,
                            scale: 0
                        }}
                        animate={{
                            bottom: '120%',
                            left: `${Math.random() * 100}%`, // Drift
                            scale: [0, 1, 0],
                            opacity: [0, 0.8, 0]
                        }}
                        transition={{
                            duration: 3 + Math.random() * 2,
                            repeat: Infinity,
                            delay: Math.random() * 5,
                            ease: "linear"
                        }}
                    />
                ))}
            </div>
        </div>
    );
};
