"use client";
import React from 'react';
import { DailySummaryCard } from '@/components/insight-cards/DailySummaryCard';
import { RetroArcadeCard } from '@/components/insight-cards/RetroArcadeCard';
import { ComicBookCard } from '@/components/insight-cards/ComicBookCard';

export default function DemoPage() {
    // Sample Data 1: Heavy Day
    const heavyDayData = {
        repoStats: [
            { name: 'user/gitvibe-web', commits: 15 },
        ],
        topMessages: [
            "feat: implemented pixel art rendering engine",
            "fix: resolved collision detection bug",
            "chore: updated dependency lockfile",
            "docs: added usage guide for new components"
        ],
        commitCount: 42,
        estimatedTimeSpent: 6.5,
        languageStats: [{ name: 'TypeScript', color: '#3178c6', percentage: 70, bytes: 0 }],
        avatarUrl: "https://github.com/shadcn.png",
        commitsByTime: { morning: 10, afternoon: 14, evening: 0, night: 0 },
        grindScore: "God Mode 🔥" as const,
        repoNames: ['user/gitvibe-web'],
        fileTypes: [],
        commitSizes: { small: 0, medium: 0, large: 0, massive: 0 },
        linesAdded: 1250,
        linesDeleted: 120,
        filesChanged: 15,
        activeHours: "Afternoon",
        currentStreak: 12
    };

    const username = "vivek";
    const date = new Date();

    return (
        <div className="min-h-screen bg-neutral-900 p-8 font-sans">
            <div className="max-w-6xl mx-auto">
                <div className="mb-12 text-center text-white">
                    <h1 className="text-4xl font-bold mb-2">Pack 2: New Styles</h1>
                    <p className="opacity-70">Three distinct vibes for your daily updates</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

                    {/* Card 1: Clean Summary */}
                    <div className="flex flex-col gap-4">
                        <h2 className="text-white font-mono text-sm text-center opacity-50 uppercase tracking-widest">
                            1. The Daily Brief
                        </h2>
                        <div className="aspect-[4/5] transform hover:scale-105 transition-transform duration-300">
                            <DailySummaryCard data={heavyDayData} username={username} date={date} />
                        </div>
                        <p className="text-xs text-center text-gray-500">Professional, clean, data-focused.</p>
                    </div>

                    {/* Card 2: Retro Arcade */}
                    <div className="flex flex-col gap-4">
                        <h2 className="text-white font-mono text-sm text-center opacity-50 uppercase tracking-widest">
                            2. Retro Arcade (Requested)
                        </h2>
                        <div className="aspect-[4/5] transform hover:scale-105 transition-transform duration-300 shadow-purple-500/20 shadow-xl">
                            <RetroArcadeCard data={heavyDayData} username={username} date={date} />
                        </div>
                        <p className="text-xs text-center text-gray-500">Pixel art, health bars, high scores.</p>
                    </div>

                    {/* Card 3: Comic Book */}
                    <div className="flex flex-col gap-4">
                        <h2 className="text-white font-mono text-sm text-center opacity-50 uppercase tracking-widest">
                            3. Comic Hero (Requested)
                        </h2>
                        <div className="aspect-[4/5] transform hover:scale-105 transition-transform duration-300">
                            <ComicBookCard data={heavyDayData} username={username} date={date} />
                        </div>
                        <p className="text-xs text-center text-gray-500">Halftone patterns, bold outlines, pop art.</p>
                    </div>

                </div>
            </div>
        </div>
    );
}
