"use client";
import React, { useState, useEffect } from 'react';
import { getLeaderboard, LeaderboardEntry } from '@/lib/leaderboard';
import { Trophy, X, Clock, Calendar } from 'lucide-react';

interface LeaderboardProps {
    currentUsername?: string;
    onClose: () => void;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ currentUsername, onClose }) => {
    const [timeFilter, setTimeFilter] = useState<'24h' | 'today'>('24h');
    const [entries, setEntries] = useState<LeaderboardEntry[]>([]);

    useEffect(() => {
        setEntries(getLeaderboard(timeFilter));
    }, [timeFilter]);

    const getRankEmoji = (rank: number) => {
        if (rank === 1) return '🥇';
        if (rank === 2) return '🥈';
        if (rank === 3) return '🥉';
        return `#${rank}`;
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl w-full max-w-md max-h-[80vh] overflow-hidden border border-gray-200 dark:border-white/10 animate-in slide-in-from-bottom-4 duration-300">
                {/* Header */}
                <div className="p-6 border-b border-gray-200 dark:border-white/10">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <Trophy className="w-6 h-6 text-accent-green" />
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Leaderboard</h2>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-lg transition-colors"
                        >
                            <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                        </button>
                    </div>

                    {/* Time Filter */}
                    <div className="flex gap-2">
                        <button
                            onClick={() => setTimeFilter('24h')}
                            className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-mono text-sm transition-all ${timeFilter === '24h'
                                    ? 'bg-accent-green text-black'
                                    : 'bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/10'
                                }`}
                        >
                            <Clock className="w-4 h-4" />
                            Last 24h
                        </button>
                        <button
                            onClick={() => setTimeFilter('today')}
                            className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-mono text-sm transition-all ${timeFilter === 'today'
                                    ? 'bg-accent-green text-black'
                                    : 'bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/10'
                                }`}
                        >
                            <Calendar className="w-4 h-4" />
                            Today
                        </button>
                    </div>
                </div>

                {/* Leaderboard List */}
                <div className="overflow-y-auto max-h-[calc(80vh-180px)]">
                    {entries.length === 0 ? (
                        <div className="p-12 text-center">
                            <Trophy className="w-12 h-12 text-gray-300 dark:text-gray-700 mx-auto mb-3" />
                            <p className="text-gray-500 dark:text-gray-400 font-mono text-sm">
                                No entries yet. Generate a card to appear on the leaderboard!
                            </p>
                        </div>
                    ) : (
                        <div className="p-4 space-y-2">
                            {entries.map((entry, index) => {
                                const isCurrentUser = entry.username === currentUsername;
                                return (
                                    <div
                                        key={`${entry.username}-${entry.timestamp}`}
                                        className={`flex items-center gap-3 p-3 rounded-lg transition-all ${isCurrentUser
                                                ? 'bg-accent-green/10 border-2 border-accent-green'
                                                : 'bg-gray-50 dark:bg-white/5 border border-transparent hover:border-gray-200 dark:hover:border-white/10'
                                            }`}
                                    >
                                        {/* Rank */}
                                        <div className="text-2xl font-bold w-12 text-center">
                                            {getRankEmoji(index + 1)}
                                        </div>

                                        {/* Avatar */}
                                        <img
                                            src={entry.avatarUrl}
                                            alt={entry.username}
                                            className="w-10 h-10 rounded-full border-2 border-gray-200 dark:border-white/20"
                                        />

                                        {/* Info */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2">
                                                <p className="font-bold text-gray-900 dark:text-white truncate">
                                                    @{entry.username}
                                                </p>
                                                {isCurrentUser && (
                                                    <span className="px-2 py-0.5 bg-accent-green text-black text-xs font-mono rounded">
                                                        YOU
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-xs text-gray-500 dark:text-gray-400 font-mono">
                                                {entry.grindScore}
                                            </p>
                                        </div>

                                        {/* Commits */}
                                        <div className="text-right">
                                            <p className="text-2xl font-bold text-gray-900 dark:text-white font-mono">
                                                {entry.commitCount}
                                            </p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                                commits
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
