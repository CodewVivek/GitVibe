"use client";
import React from 'react';
import { EnhancedCommitData } from '@/types';
import { Clock, GitCommit, FileCode, Calendar } from 'lucide-react';

interface DailySummaryCardProps {
    data: EnhancedCommitData;
    username: string;
    date: Date;
}

export const DailySummaryCard: React.FC<DailySummaryCardProps> = ({ data, username, date }) => {
    // Format date: "Mon, Dec 31"
    const dateStr = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

    // Get primary repo (the one with most commits)
    const primaryRepo = data.repoStats[0];
    const repoName = primaryRepo ? primaryRepo.name.split('/').pop() : 'Various Repos';
    const otherReposCount = Math.max(0, data.repoStats.length - 1);

    // Get top language
    const topLanguage = data.languageStats[0]?.name || 'Code';
    const langColor = data.languageStats[0]?.color || '#ffffff';

    return (
        <div className="w-full h-full bg-[#0D1117] rounded-2xl p-6 border border-gray-800 relative overflow-hidden flex flex-col justify-between shadow-2xl">
            {/* Top accent gradient */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500" />

            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <img
                        src={data.avatarUrl}
                        alt={username}
                        className="w-10 h-10 rounded-full border border-gray-700"
                    />
                    <div>
                        <h3 className="text-white font-bold text-sm">@{username}</h3>
                        <p className="text-gray-500 text-xs font-mono">{dateStr}</p>
                    </div>
                </div>
                <div className="px-3 py-1 bg-white/5 rounded-full border border-white/10 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-gray-300 text-xs font-mono">Daily Update</span>
                </div>
            </div>

            {/* Main Content: Repo & Work */}
            <div className="flex-1">
                <div className="mb-4">
                    <span className="text-gray-500 text-xs uppercase tracking-wider font-mono block mb-1">Working on</span>
                    <div className="flex items-baseline gap-2">
                        <h2 className="text-2xl font-bold text-white tracking-tight">
                            {repoName}
                        </h2>
                        {otherReposCount > 0 && (
                            <span className="text-gray-500 text-sm font-mono self-end">
                                + {otherReposCount} others
                            </span>
                        )}
                    </div>
                </div>

                <div className="space-y-3 mb-6">
                    {data.commitCount === 0 ? (
                        <div className="flex flex-col items-center justify-center py-6 text-center opacity-70">
                            <span className="text-2xl mb-2 grayscale">💤</span>
                            <p className="text-gray-400 text-sm font-mono">No commits made today.</p>
                            <p className="text-gray-600 text-xs font-mono mt-1">Recharging for the next sprint.</p>
                        </div>
                    ) : data.summary ? (
                        <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-yellow-400 text-xs uppercase tracking-wider font-mono">⚡ Daily Briefing</span>
                            </div>
                            <p className="text-gray-300 text-sm leading-relaxed font-mono">
                                {data.summary}
                            </p>
                        </div>
                    ) : (
                        // Fallback to raw list if AI summary fails
                        <>
                            {data.topMessages.slice(0, 4).map((msg, idx) => (
                                <div key={idx} className="flex items-start gap-3 group">
                                    <span className="text-gray-600 mt-1.5">•</span>
                                    <p className="text-gray-300 text-sm leading-relaxed font-mono group-hover:text-white transition-colors">
                                        {msg}
                                    </p>
                                </div>
                            ))}
                            {data.topMessages.length > 4 && (
                                <p className="text-gray-600 text-xs font-mono pl-4 italic">
                                    ...and {data.topMessages.length - 4} more updates
                                </p>
                            )}
                        </>
                    )}
                </div>
            </div>

            {/* Footer Stats */}
            <div className="pt-4 border-t border-gray-800 grid grid-cols-3 gap-4">
                <div className="text-center">
                    <div className="flex items-center justify-center gap-1.5 text-gray-500 mb-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span className="text-xs uppercase font-mono tracking-wider">Time</span>
                    </div>
                    <p className="text-white font-bold font-mono">
                        {data.estimatedTimeSpent}h
                        <span className="text-gray-600 text-xs font-normal ml-1">Est.</span>
                    </p>
                </div>

                <div className="text-center border-l border-gray-800">
                    <div className="flex items-center justify-center gap-1.5 text-gray-500 mb-1">
                        <GitCommit className="w-3.5 h-3.5" />
                        <span className="text-xs uppercase font-mono tracking-wider">Commits</span>
                    </div>
                    <p className="text-white font-bold font-mono">{data.commitCount}</p>
                </div>

                <div className="text-center border-l border-gray-800">
                    <div className="flex items-center justify-center gap-1.5 text-gray-500 mb-1">
                        <FileCode className="w-3.5 h-3.5" />
                        <span className="text-xs uppercase font-mono tracking-wider">Lang</span>
                    </div>
                    <div className="flex items-center justify-center gap-1.5">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: langColor }} />
                        <p className="text-white font-bold font-mono text-sm">{topLanguage}</p>
                    </div>
                </div>
            </div>

            {/* Branding */}
            <div className="absolute bottom-2 right-3 opacity-20 hover:opacity-100 transition-opacity">
                <span className="text-[10px] text-white font-mono">via gitvibe.com</span>
            </div>
        </div>
    );
};
