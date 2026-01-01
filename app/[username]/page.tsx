"use client";

import React, { useState, useEffect, use } from 'react';
import { HeroSection } from '@/components/HeroSection';
import { CaptionGenerator } from '@/components/CaptionGenerator';
import { ScrollableVibeCard } from '@/components/ScrollableVibeCard';
import { DownloadButton } from '@/components/DownloadButton';
import { ShareButton } from '@/components/ShareButton';
import { VibeCardSkeleton } from '@/components/VibeCardSkeleton';
import { NowShippingFeed } from '@/components/NowShippingFeed';
import { ShootingStars } from '@/components/ui/shooting-stars';
import { StarsBackground } from '@/components/ui/stars-background';
import { fetchGithubData, analyzeCommits, CommitAnalysis } from '@/lib/githubUtils';
import { analyzeEnhancedCommits } from '@/lib/insightUtils';
import { saveToLeaderboard } from '@/lib/leaderboard';
import { CardTheme, EnhancedCommitData } from '@/types';
import { AlertCircle, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';

interface PageProps {
    params: Promise<{ username: string }>;
}

export default function UserVibePage({ params }: PageProps) {
    const resolvedParams = use(params);
    const username = resolvedParams.username;
    const searchParams = useSearchParams();
    const router = useRouter();

    const [date, setDate] = useState(new Date());
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [data, setData] = useState<CommitAnalysis | null>(null);
    const [enhancedData, setEnhancedData] = useState<EnhancedCommitData | null>(null);

    // Sync date from URL
    useEffect(() => {
        const dateParam = searchParams.get('date');
        if (dateParam) {
            setDate(new Date(dateParam));
        }
    }, [searchParams]);

    // Fetch data on mount or param change
    useEffect(() => {
        if (username) {
            handleFetch(username, date);
        }
    }, [username, date]);

    const handleFetch = async (user: string, selectedDate: Date) => {
        setLoading(true);
        setError(null);

        try {
            const rawData = await fetchGithubData(user, selectedDate);
            const analysis = analyzeCommits(rawData);
            const enhanced = await analyzeEnhancedCommits(rawData);

            setData(analysis);
            setEnhancedData(enhanced);

            saveToLeaderboard({
                username: user,
                commitCount: analysis.commitCount,
                avatarUrl: analysis.avatarUrl,
                grindScore: analysis.grindScore,
                date: selectedDate.toLocaleDateString('en-CA'),
            });
        } catch (err: any) {
            setError(err.message || "Failed to fetch data");
        } finally {
            setLoading(false);
        }
    };

    const handleDateChange = (newDate: Date) => {
        const dateStr = newDate.toLocaleDateString('en-CA');
        router.push(`/${username}?date=${dateStr}`);
    };

    return (
        <main className="flex min-h-screen flex-col items-center p-4 bg-background text-foreground selection:bg-accent-green/30 relative overflow-hidden pb-24">
            <div className="fixed bottom-0 left-0 right-0 z-[100]">
                <NowShippingFeed />
            </div>

            <div className="hidden dark:block">
                <StarsBackground className="z-0" starDensity={0.0002} />
                <ShootingStars className="z-0" />
            </div>

            {/* Header / Back Link */}
            <div className="w-full max-w-4xl flex items-center justify-between mb-8 relative z-50">
                <Link
                    href="/"
                    className="flex items-center gap-2 text-sm font-mono opacity-50 hover:opacity-100 transition-opacity"
                >
                    <ChevronLeft className="w-4 h-4" /> Back to Search
                </Link>
                <h1 className="text-xl font-bold tracking-tighter">
                    Git<span className="text-accent-green">Vibe</span>
                </h1>
            </div>

            <HeroSection
                username={username}
                setUsername={() => { }} // Read only on this page
                date={date}
                setDate={handleDateChange}
                onGenerate={() => { }} // Using separate route
                loading={loading}
                hideSearchBar={true}
            />

            {error && (
                <div className="flex items-center gap-2 text-red-500 dark:text-red-400 bg-red-500/10 dark:bg-red-400/10 px-4 py-3 rounded-lg border border-red-500/20 dark:border-red-400/20 mb-8 text-sm sm:text-base w-full max-w-xl mx-4 relative z-50">
                    <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                    <span>{error}</span>
                </div>
            )}

            {loading ? (
                <div className="flex flex-col items-center w-full px-4 gap-6 animate-in fade-in duration-300 relative z-50">
                    <VibeCardSkeleton />
                </div>
            ) : data && (
                <div className="flex flex-col items-center w-full px-4 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-700 relative z-50">
                    <ScrollableVibeCard
                        data={data}
                        enhancedData={enhancedData}
                        username={username}
                        date={date}
                    />
                    <div className="flex flex-wrap gap-3 justify-center relative z-50">
                        <ShareButton username={username} date={date} />
                        <DownloadButton cardId="vibe-card" username={username} date={date} />
                    </div>
                    <CaptionGenerator data={data} username={username} />
                </div>
            )}

            <footer className="mt-auto pt-12 pb-16 text-neutral-500 dark:text-neutral-600 text-xs font-mono text-center">
                Featured on <a href="https://launchit.site" target="_blank" rel="noopener noreferrer">Launchit.site</a>
            </footer>
        </main>
    );
}
