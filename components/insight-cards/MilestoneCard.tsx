import React, { useMemo } from 'react';
import { EnhancedCommitData } from '@/types';
import { motion } from 'framer-motion';
import { CheckCircle2, Star, Rocket, Code2 } from 'lucide-react';

interface MilestoneCardProps {
    data: EnhancedCommitData;
    username: string;
    date: Date;
}

export const MilestoneCard: React.FC<MilestoneCardProps> = ({ data, username }) => {
    // Generate milestones based on data
    const milestones = useMemo(() => {
        const list = [];

        // Repo milestones
        data.repoStats.slice(0, 3).forEach(repo => {
            list.push({
                title: `Updated ${repo.name.split('/').pop()}`,
                status: 'completed',
                metric: `${repo.commits} commits`,
                icon: <Code2 className="w-4 h-4 text-emerald-400" />
            });
        });

        // Language achievement
        if (data.languageStats.length > 0) {
            list.push({
                title: `Mastered ${data.languageStats[0].name}`,
                status: 'completed',
                metric: `${data.languageStats[0].percentage}% focus`,
                icon: <Star className="w-4 h-4 text-amber-400" />
            });
        }

        // Lines achievement
        if (data.linesAdded > 100) {
            list.push({
                title: `Shipped ${data.linesAdded} lines`,
                status: 'completed',
                metric: 'Heavy lifting',
                icon: <Rocket className="w-4 h-4 text-blue-400" />
            });
        }

        return list;
    }, [data, username]);

    return (
        <div className="w-full h-full bg-[#0a0a0a] relative overflow-hidden flex flex-col p-6 font-sans text-white border border-white/5 shadow-2xl">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-[100px] -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 blur-[100px] translate-y-1/2 -translate-x-1/2" />

            {/* Header */}
            <div className="relative z-10 mb-8 mt-2">
                <h3 className="text-[10px] uppercase tracking-[0.3em] font-black text-emerald-500 mb-1">
                    Daily Proof of Work
                </h3>
                <h2 className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
                    Milestones <span className="text-neutral-600 text-lg font-mono">/ {milestones.filter(m => m.status === 'completed').length}</span>
                </h2>
            </div>

            {/* Checklist */}
            <div className="relative z-10 flex-1 space-y-4">
                {milestones.map((milestone, i) => (
                    <motion.div
                        key={i}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className={`group flex items-center justify-between p-3 rounded-xl border transition-all duration-300 ${milestone.status === 'completed'
                            ? 'bg-white/5 border-white/10'
                            : 'bg-transparent border-dashed border-neutral-800 opacity-50'
                            }`}
                    >
                        <div className="flex items-center gap-3">
                            <div className="flex-shrink-0">
                                {milestone.status === 'completed' ? (
                                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                                ) : null}
                            </div>
                            <div>
                                <h4 className={`text-sm font-bold tracking-tight ${milestone.status === 'completed' ? 'text-white' : 'text-neutral-600'}`}>
                                    {milestone.title}
                                </h4>
                                <div className="flex items-center gap-1.5 mt-0.5 text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-500">
                                    {milestone.icon}
                                    {milestone.metric}
                                </div>
                            </div>
                        </div>

                        {milestone.status === 'completed' && (
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                                <Star className="w-4 h-4 text-emerald-500/50 fill-emerald-500/20" />
                            </div>
                        )}
                    </motion.div>
                ))}
            </div>

            {/* Footer */}
            <div className="relative z-10 mt-auto pt-6 flex items-center justify-between border-t border-white/5">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-black tracking-[0.2em] text-neutral-500 uppercase">
                        Built in Public
                    </span>
                </div>
                <div className="text-[10px] font-mono text-neutral-700">
                    @{username}
                </div>
            </div>
        </div>
    );
};
