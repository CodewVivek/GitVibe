"use client";

import React, { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { getLeaderboard, LeaderboardEntry } from '@/lib/leaderboard';
import { Rocket, Flame, Zap, Package, GitCommit } from 'lucide-react';

const MOCK_GLOBAL_SHIPS = [
    { username: 'alex_dev', commits: 15, repo: 'shadcn-ui', status: 'shipped' },
    { username: 'sarah_codes', commits: 8, repo: 'nextjs-blog', status: 'deployed' },
    { username: 'mike_builds', commits: 22, repo: 'supabase-auth', status: 'pushed' },
    { username: 'emily_tech', commits: 5, repo: 'vibe-check', status: 'shipped' },
    { username: 'jason_git', commits: 12, repo: 'gitvibe-core', status: 'pushed' },
    { username: 'lisa_design', commits: 4, repo: 'ui-kit-v2', status: 'deployed' },
];

export const NowShippingFeed: React.FC = () => {
    const [localEntries, setLocalEntries] = useState<LeaderboardEntry[]>([]);

    useEffect(() => {
        // Load initial local data
        setLocalEntries(getLeaderboard('24h'));

        const handleUpdate = () => {
            setLocalEntries(getLeaderboard('24h'));
        };

        window.addEventListener('storage', handleUpdate);
        window.addEventListener('gitvibe_ship', handleUpdate);

        return () => {
            window.removeEventListener('storage', handleUpdate);
            window.removeEventListener('gitvibe_ship', handleUpdate);
        };
    }, []);

    // Combine local and mock global data
    const allShips = useMemo(() => {
        const local = localEntries.map(e => ({
            username: e.username,
            commits: e.commitCount,
            repo: 'Activity',
            isLocal: true
        }));

        const global = MOCK_GLOBAL_SHIPS.map(g => ({
            username: g.username,
            commits: g.commits,
            repo: g.repo,
            isLocal: false
        }));

        // Mix them up a bit
        return [...local, ...global, ...local, ...global];
    }, [localEntries]);

    if (allShips.length === 0) return null;

    return (
        <div
            className="w-full bg-black/40 backdrop-blur-md border-y border-white/5 overflow-hidden h-10 flex items-center relative z-50 group"
        >
            <style jsx>{`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-100%); }
                }
                .ticker-content {
                    display: flex;
                    align-items: center;
                    gap: 2rem;
                    white-space: nowrap;
                    padding-left: 100%;
                    animation: marquee 40s linear infinite;
                }
                .group:hover .ticker-content {
                    animation-play-state: paused;
                }
            `}</style>

            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

            <div className="ticker-content">
                {allShips.map((ship, idx) => (
                    <div key={`${ship.username}-${idx}`} className="flex items-center gap-3">
                        {ship.isLocal ? (
                            <span className="flex items-center gap-1.5 px-2 py-0.5 bg-accent-green/20 text-accent-green text-[10px] font-black rounded uppercase border border-accent-green/30 animate-pulse">
                                <Zap className="w-3 h-3 fill-accent-green" /> Just Shipped
                            </span>
                        ) : (
                            <span className="flex items-center gap-1.5 text-neutral-500 text-[10px] font-bold uppercase tracking-widest">
                                <Package className="w-3 h-3" /> Shipping
                            </span>
                        )}

                        <span className="font-mono text-xs text-white flex items-center gap-2">
                            <span className="text-neutral-400">@</span>
                            <span className={ship.isLocal ? "text-white font-bold" : "text-neutral-200"}>
                                {ship.username}
                            </span>
                        </span>

                        <span className="text-[10px] font-mono text-neutral-500 flex items-center gap-1">
                            <GitCommit className="w-3 h-3" />
                            {ship.commits} commits
                        </span>

                        <div className="w-1 h-1 rounded-full bg-neutral-800 mx-2" />
                    </div>
                ))}
            </div>
        </div>
    );
};
