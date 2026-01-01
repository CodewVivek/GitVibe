import React from 'react';
import { CommitAnalysis } from '@/lib/githubUtils';
import { CardTheme } from '@/types';
import { useCounterAnimation } from '@/lib/useCounterAnimation';
import { GitCommit, Trophy, Calendar } from 'lucide-react';

interface VibeCardProps {
    data: CommitAnalysis;
    username: string;
    date: Date;
    theme?: CardTheme;
}

export const VibeCard: React.FC<VibeCardProps> = ({ data, username, date, theme = 'cyber' }) => {
    // Animated counter for commit count
    const animatedCount = useCounterAnimation(data.commitCount, 1000);

    // Theme configurations
    const themeStyles = {
        cyber: {
            container: "bg-gradient-to-br from-neutral-200 to-neutral-100 dark:from-neutral-900 dark:to-black border-neutral-300 dark:border-white/10",
            glow1: "bg-accent-green/10 group-hover:bg-accent-green/20",
            glow2: "bg-accent-blue/10 group-hover:bg-accent-blue/20",
            grid: "bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px]",
            username: "bg-gradient-to-r from-neutral-900 to-neutral-600 dark:from-white dark:to-neutral-400",
            commitCount: "text-neutral-900 dark:text-white"
        },
        minimal: {
            container: "bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800",
            glow1: "hidden",
            glow2: "hidden",
            grid: "hidden",
            username: "bg-gradient-to-r from-neutral-900 to-neutral-700 dark:from-white dark:to-neutral-300",
            commitCount: "text-neutral-900 dark:text-white"
        },
        gradient: {
            container: "bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 border-white/20",
            glow1: "bg-white/20 group-hover:bg-white/30",
            glow2: "bg-white/20 group-hover:bg-white/30",
            grid: "bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:32px_32px]",
            username: "bg-gradient-to-r from-white to-white/80",
            commitCount: "text-white"
        },
        terminal: {
            container: "bg-black border-green-500/30",
            glow1: "bg-green-500/10 group-hover:bg-green-500/20",
            glow2: "bg-green-500/10 group-hover:bg-green-500/20",
            grid: "bg-[linear-gradient(rgba(34,197,94,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.05)_1px,transparent_1px)] bg-[size:16px_16px]",
            username: "bg-gradient-to-r from-green-400 to-green-300",
            commitCount: "text-green-400 font-mono"
        },
        glass: {
            container: "bg-white/10 dark:bg-black/10 backdrop-blur-2xl border-white/20 dark:border-white/10",
            glow1: "bg-gradient-to-r from-purple-500/20 to-pink-500/20 group-hover:from-purple-500/30 group-hover:to-pink-500/30",
            glow2: "bg-gradient-to-r from-blue-500/20 to-cyan-500/20 group-hover:from-blue-500/30 group-hover:to-cyan-500/30",
            grid: "bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px]",
            username: "bg-gradient-to-r from-white to-white/90 dark:from-white dark:to-white/80",
            commitCount: "text-white dark:text-white"
        },
        'build-in-public': {
            container: "bg-white text-black",
            glow1: "hidden",
            glow2: "hidden",
            grid: "hidden",
            username: "text-black",
            commitCount: "text-black"
        },
        'comic-hero': {
            container: "hidden",
            glow1: "hidden",
            glow2: "hidden",
            grid: "hidden",
            username: "hidden",
            commitCount: "hidden"
        },
        'daily-brief': {
            container: "hidden",
            glow1: "hidden",
            glow2: "hidden",
            grid: "hidden",
            username: "hidden",
            commitCount: "hidden"
        }
    };

    const currentTheme = themeStyles[theme];
    const isGradientTheme = theme === 'gradient';
    const isTerminalTheme = theme === 'terminal';
    const isGlassTheme = theme === 'glass';

    // Text colors based on theme
    const textColor = isGradientTheme || isTerminalTheme || isGlassTheme
        ? "text-white/90"
        : "text-neutral-600 dark:text-neutral-400";

    const secondaryTextColor = isGradientTheme || isTerminalTheme || isGlassTheme
        ? "text-white/70"
        : "text-neutral-500 dark:text-neutral-500";

    return (
        <div className={`w-full max-w-2xl h-full rounded-xl border p-4 sm:p-6 md:p-8 shadow-2xl relative overflow-hidden group transition-all duration-300 ${currentTheme.container}`}>
            {/* Background Elements */}
            <div className={`absolute top-0 right-0 w-64 h-64 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 transition-colors duration-500 ${currentTheme.glow1}`} />
            <div className={`absolute bottom-0 left-0 w-64 h-64 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 transition-colors duration-500 ${currentTheme.glow2}`} />

            {/* Grid Pattern Overlay */}
            <div className={`absolute inset-0 pointer-events-none ${currentTheme.grid}`} />

            <div className="relative z-10 h-full flex flex-col justify-between">
                {/* Header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
                    <div className="flex items-center gap-3 sm:gap-4">
                        {data.avatarUrl && (
                            <img
                                src={data.avatarUrl}
                                alt={username}
                                className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full border-2 shadow-lg ${isGradientTheme || isTerminalTheme || isGlassTheme
                                    ? 'border-white/30'
                                    : 'border-neutral-300 dark:border-white/20'
                                    }`}
                            />
                        )}
                        <div>
                            <h2 className={`text-xl sm:text-2xl font-bold bg-clip-text text-transparent ${currentTheme.username}`}>
                                @{username}
                            </h2>
                            <div className={`flex items-center gap-2 text-xs sm:text-sm ${textColor}`}>
                                <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                                <span className="hidden sm:inline">{date.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</span>
                                <span className="sm:hidden">{date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                            </div>
                        </div>
                    </div>
                    <div className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border backdrop-blur-md flex items-center gap-2 text-xs sm:text-sm whitespace-nowrap
            ${data.grindScore.includes('God Mode') ? 'text-orange-500 border-orange-500/30 bg-orange-500/10' :
                            data.grindScore.includes('Flow State') ? 'text-accent-blue border-accent-blue/30 bg-accent-blue/10' :
                                data.grindScore.includes('Steady') ? 'text-accent-green border-accent-green/30 bg-accent-green/10' :
                                    isGradientTheme || isTerminalTheme || isGlassTheme
                                        ? 'text-white border-white/20 bg-white/10'
                                        : 'text-neutral-600 dark:text-neutral-400 border-neutral-300 dark:border-white/10 bg-neutral-200 dark:bg-white/5'}`}>
                        <Trophy className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="font-bold">{data.grindScore}</span>
                    </div>
                </div>

                {/* Main Stat */}
                <div className="flex items-baseline gap-2 sm:gap-4 mt-4 sm:mt-8">
                    <span className={`text-5xl sm:text-6xl md:text-7xl font-mono font-bold tracking-tighter ${currentTheme.commitCount}`}>
                        {animatedCount}
                    </span>
                    <span className={`text-base sm:text-lg md:text-xl font-medium ${textColor}`}>
                        Commit{data.commitCount !== 1 ? 's' : ''} Today
                    </span>
                </div>

                {/* Repos List */}
                <div className="mt-auto">
                    <p className={`text-xs sm:text-sm mb-2 sm:mb-3 font-mono uppercase tracking-wider ${secondaryTextColor}`}>Shipped updates to</p>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {data.commitCount === 0 ? (
                            <span className={`text-xs sm:text-sm font-mono italic ${secondaryTextColor}`}>
                                No updates shipped... yet.
                            </span>
                        ) : (
                            <>
                                {data.repoNames.slice(0, 2).map((repo) => (
                                    <span
                                        key={repo}
                                        className={`px-2 py-1 sm:px-3 sm:py-1 rounded-md border text-xs sm:text-sm font-mono flex items-center gap-1 sm:gap-2 transition-colors ${isGradientTheme || isTerminalTheme || isGlassTheme
                                            ? 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                                            : 'bg-neutral-300 dark:bg-white/5 border-neutral-400 dark:border-white/10 text-neutral-800 dark:text-neutral-300 hover:bg-neutral-400 dark:hover:bg-white/10'
                                            }`}
                                    >
                                        <GitCommit className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                                        <span className="truncate max-w-[100px] sm:max-w-none">{repo}</span>
                                    </span>
                                ))}
                                {data.repoNames.length > 2 && (
                                    <span className={`px-2 py-1 sm:px-3 sm:py-1 rounded-md border text-xs sm:text-sm font-mono ${isGradientTheme || isTerminalTheme || isGlassTheme
                                        ? 'bg-white/10 border-white/20 text-white/70'
                                        : 'bg-neutral-300 dark:bg-white/5 border-neutral-400 dark:border-white/10 text-neutral-600 dark:text-neutral-400'
                                        }`}>
                                        +{data.repoNames.length - 2} more
                                    </span>
                                )}
                            </>
                        )}
                    </div>

                    <div className={`flex flex-col sm:flex-row justify-between items-start sm:items-end gap-2 sm:gap-0 mt-4 sm:mt-6 border-t pt-3 sm:pt-4 ${isGradientTheme || isTerminalTheme || isGlassTheme
                        ? 'border-white/20'
                        : 'border-neutral-300 dark:border-white/10'
                        }`}>
                        <div className="flex items-center gap-2">
                            <div className={`h-1.5 w-1.5 rounded-full animate-pulse ${isTerminalTheme ? 'bg-green-400' : 'bg-accent-green'
                                }`} />
                            <span className={`text-xs font-mono ${secondaryTextColor}`}>LIVE ACTIVITY</span>
                        </div>
                        <div className={`text-xs font-mono ${isGradientTheme || isTerminalTheme || isGlassTheme
                            ? 'text-white/50'
                            : 'text-neutral-400 dark:text-neutral-600'
                            }`}>
                            Generated by GitVibe
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
