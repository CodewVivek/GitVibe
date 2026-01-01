import React from 'react';
import { motion } from 'framer-motion';
import { EnhancedCommitData } from '@/types';
import { Code2, Database, Globe } from 'lucide-react';

interface LanguageHoloCardProps {
    data: EnhancedCommitData;
    username: string;
    date: Date;
}

export const LanguageHoloCard: React.FC<LanguageHoloCardProps> = ({ data, username }) => {
    const stats = data.languageStats || [];
    const totalBytes = stats.reduce((acc, curr) => acc + curr.bytes, 0);

    return (
        <div className="w-full h-full bg-black relative overflow-hidden flex flex-col font-mono text-white border-4 border-neutral-800 rounded-xl">
            {/* Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px]" />

            {/* Scanline */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/10 to-transparent h-[10px] w-full animate-scan" style={{ animationDuration: '3s' }} />

            {/* Header */}
            <div className="relative z-10 px-6 pt-6 pb-2 border-b border-cyan-900/50 flex justify-between items-center">
                <div className="flex items-center gap-2 text-cyan-400">
                    <Database className="w-4 h-4" />
                    <span className="text-xs font-bold tracking-widest">LANG_ANALYSIS</span>
                </div>
                <div className="text-[10px] text-cyan-600 animate-pulse">
                    LIVE_FEED
                </div>
            </div>

            {/* Content Area */}
            <div className="relative z-10 flex-1 p-6 flex flex-col justify-center gap-3">
                {stats.length === 0 ? (
                    <div className="text-center text-neutral-500">No language data found.</div>
                ) : (
                    stats.slice(0, 5).map((lang, index) => (
                        <motion.div
                            key={lang.name}
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="group"
                        >
                            <div className="flex justify-between items-end mb-1 text-xs">
                                <span className="font-bold text-cyan-100 group-hover:text-white transition-colors">{lang.name}</span>
                                <span className="text-cyan-600">{Math.round(lang.percentage)}%</span>
                            </div>

                            {/* Bar Container */}
                            <div className="h-2 w-full bg-cyan-900/30 rounded-full overflow-hidden relative">
                                {/* Bar Fill */}
                                <motion.div
                                    className="h-full rounded-full relative"
                                    style={{ backgroundColor: lang.color || '#06b6d4' }}
                                    initial={{ width: 0 }}
                                    animate={{ width: `${lang.percentage}%` }}
                                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                                >
                                    {/* Glint on bar */}
                                    <div className="absolute top-0 right-0 bottom-0 w-[2px] bg-white/50 blur-[1px]" />
                                </motion.div>
                            </div>
                        </motion.div>
                    ))
                )}
            </div>

            {/* Footer data */}
            <div className="relative z-10 p-4 bg-cyan-950/20 border-t border-cyan-900/30 flex justify-between items-center text-[10px] text-cyan-600">
                <span>TOTAL_LOAD: {(totalBytes / 1024).toFixed(1)} KB</span>
                <span>ID: {username.toUpperCase()}</span>
            </div>
        </div>
    );
};
