import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { VibeCard } from './VibeCard';
import { DailySummaryCard } from './insight-cards/DailySummaryCard';
import { RetroArcadeCard } from './insight-cards/RetroArcadeCard';
import { ComicBookCard } from './insight-cards/ComicBookCard';
import { CommitAnalysis } from '@/lib/githubUtils';
import { CardTheme, EnhancedCommitData } from '@/types';
import { ChevronLeft, ChevronRight, LayoutGrid, Gamepad2 } from 'lucide-react';

interface ScrollableVibeCardProps {
    data: CommitAnalysis;
    enhancedData: EnhancedCommitData | null;
    username: string;
    date: Date;
}

// Pack 1: Themes
const themes: CardTheme[] = ['cyber', 'build-in-public', 'comic-hero', 'daily-brief', 'minimal', 'gradient', 'terminal', 'glass'];

const themeDescriptions: Record<CardTheme, string> = {
    cyber: 'Futuristic neon vibes',
    'build-in-public': 'Social media ready',
    'comic-hero': 'Comic book style',
    'daily-brief': 'AI Daily Summary',
    minimal: 'Clean and simple',
    gradient: 'Vibrant gradients',
    terminal: 'Hacker aesthetic',
    glass: 'Glassmorphism',
};

import { MusicCard } from './insight-cards/MusicCard';
import { HoloCard } from './insight-cards/HoloCard';
import { BuildInPublicCard } from './insight-cards/BuildInPublicCard';
import { OrbitCard } from './insight-cards/OrbitCard';
import { StreakFlameCard } from './insight-cards/StreakFlameCard';
import { LanguageHoloCard } from './insight-cards/LanguageHoloCard';
import { TrophyCard } from './insight-cards/TrophyCard';
import { SnakeCard } from './insight-cards/SnakeCard';
import { BugBlasterCard } from './insight-cards/BugBlasterCard';
import { BrickBreakerCard } from './insight-cards/BrickBreakerCard';
import { ReceiptCard } from './insight-cards/ReceiptCard';
import { MilestoneCard } from './insight-cards/MilestoneCard';

// Pack 2: Arcade (Insights & Games)
const arcadeCards = ['Retro Arcade', 'Git Snake', 'Bug Blaster', 'Brick Breaker'];

// Pack 3: Demos (New Concepts)
const demoCards = ['Streak Flame', 'Trophy', 'Milestones', 'Language Holo', 'Music', 'Holo', 'The Invoice'];

export const ScrollableVibeCard: React.FC<ScrollableVibeCardProps> = ({
    data,
    enhancedData,
    username,
    date,
}) => {
    const [activePack, setActivePack] = useState<'classic' | 'arcade' | 'demo'>('classic');

    // Classic State
    const [activeTheme, setActiveTheme] = useState(0);

    // Arcade State
    const [activeArcadeIndex, setActiveArcadeIndex] = useState(0);

    // Demo State
    const [activeDemoIndex, setActiveDemoIndex] = useState(0);

    const [direction, setDirection] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);
    const isThrottledRef = useRef(false);


    // --- NAVIGATION HELPERS ---

    const handleNext = () => {
        setDirection(1);
        if (activePack === 'classic') {
            setActiveTheme(prev => (prev < themes.length - 1 ? prev + 1 : 0));
        } else if (activePack === 'arcade') {
            setActiveArcadeIndex(prev => (prev < arcadeCards.length - 1 ? prev + 1 : 0));
        } else {
            setActiveDemoIndex(prev => (prev < demoCards.length - 1 ? prev + 1 : 0));
        }
    };

    const handlePrev = () => {
        setDirection(-1);
        if (activePack === 'classic') {
            setActiveTheme(prev => (prev > 0 ? prev - 1 : themes.length - 1));
        } else if (activePack === 'arcade') {
            setActiveArcadeIndex(prev => (prev > 0 ? prev - 1 : arcadeCards.length - 1));
        } else {
            setActiveDemoIndex(prev => (prev > 0 ? prev - 1 : demoCards.length - 1));
        }
    };

    // --- RENDER HELPERS ---

    const renderDynamicCard = () => {
        if (!enhancedData) return <div className="text-white">Loading Data...</div>;

        const isDemo = activePack === 'demo';
        const cardName = isDemo ? demoCards[activeDemoIndex] : arcadeCards[activeArcadeIndex];

        if (cardName === 'Retro Arcade') return <RetroArcadeCard data={enhancedData} username={username} date={date} />;
        if (cardName === 'Git Snake') return <SnakeCard data={enhancedData} username={username} date={date} />;
        if (cardName === 'Bug Blaster') return <BugBlasterCard data={enhancedData} username={username} date={date} />;
        if (cardName === 'Brick Breaker') return <BrickBreakerCard data={enhancedData} username={username} date={date} />;
        if (cardName === 'Music') return <MusicCard data={enhancedData} username={username} date={date} />;
        if (cardName === 'Holo') return <HoloCard data={enhancedData} username={username} date={date} />;
        if (cardName === 'Streak Flame') return <StreakFlameCard data={enhancedData} username={username} date={date} />;
        if (cardName === 'Language Holo') return <LanguageHoloCard data={enhancedData} username={username} date={date} />;
        if (cardName === 'Trophy') return <TrophyCard data={enhancedData} username={username} date={date} />;
        if (cardName === 'Milestones') return <MilestoneCard data={enhancedData} username={username} date={date} />;
        if (cardName === 'The Invoice') return <ReceiptCard data={enhancedData} username={username} date={date} />;

        return null;
    };

    const variants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 1000 : -1000,
            opacity: 0,
            scale: 0.9,
        }),
        center: {
            x: 0,
            opacity: 1,
            scale: 1,
        },
        exit: (direction: number) => ({
            x: direction > 0 ? -1000 : 1000,
            opacity: 0,
            scale: 0.9,
        }),
    };

    // --- GESTURES ---

    // Throttle helper
    const throttle = () => {
        isThrottledRef.current = true;
        setTimeout(() => {
            isThrottledRef.current = false;
        }, 250);
    };

    // Attach non-passive wheel listener to allow preventDefault
    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const onWheel = (e: WheelEvent) => {
            // Only capture horizontal scrolling (swipes on trackpad or shift+scroll on mouse)
            // We ignore pure vertical scrolling to let the user scroll the page normally
            const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);

            if (isHorizontal) {
                e.preventDefault();
                e.stopPropagation();

                if (isThrottledRef.current) return;

                // Only use X axis for navigation
                const delta = e.deltaX;

                // Sensitivity threshold
                if (delta > 2) {
                    handleNext();
                    throttle();
                } else if (delta < -2) {
                    handlePrev();
                    throttle();
                }
            }
        };

        container.addEventListener('wheel', onWheel, { passive: false });

        return () => {
            container.removeEventListener('wheel', onWheel);
        };
    }, [activePack, activeTheme, activeArcadeIndex, activeDemoIndex]); // Re-bind when state changes so handleNext/Prev are fresh

    // --- TOUCH GESTURES ---
    const touchStartX = useRef<number | null>(null);
    const touchEndX = useRef<number | null>(null);

    const handleTouchStart = (e: React.TouchEvent) => {
        touchEndX.current = null;
        touchStartX.current = e.targetTouches[0].clientX;
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        touchEndX.current = e.targetTouches[0].clientX;
    };

    const handleTouchEnd = () => {
        if (!touchStartX.current || !touchEndX.current) return;

        const distance = touchStartX.current - touchEndX.current;
        const isLeftSwipe = distance > 50;
        const isRightSwipe = distance < -50;

        if (isLeftSwipe) {
            handleNext();
        } else if (isRightSwipe) {
            handlePrev();
        }
    };

    // ... (rest of the file with gesture handlers) ...

    const getActiveIndex = () => {
        if (activePack === 'classic') return activeTheme;
        if (activePack === 'arcade') return activeArcadeIndex;
        return activeDemoIndex;
    }

    const getCardsList = () => {
        if (activePack === 'classic') return themes;
        if (activePack === 'arcade') return arcadeCards;
        return demoCards;
    }

    return (
        <div className="w-full max-w-2xl relative flex flex-col gap-6">

            {/* PACK SELECTOR */}
            <div className="flex justify-center">
                <div className="bg-neutral-100 dark:bg-neutral-900/50 p-1 rounded-full border border-neutral-200 dark:border-white/10 flex relative">
                    {/* Sliding Background */}
                    <div
                        className={`absolute top-1 bottom-1 w-[100px] bg-white dark:bg-neutral-800 rounded-full shadow-sm transition-all duration-300 ease-spring 
                        ${activePack === 'classic' ? 'left-1' : activePack === 'arcade' ? 'left-[105px]' : 'left-[209px]'}`}
                    />

                    <button
                        onClick={() => { setActivePack('classic'); setDirection(0); }}
                        className={`relative z-10 w-[100px] px-4 py-2 rounded-full text-sm font-bold flex items-center justify-center gap-2 transition-colors ${activePack === 'classic' ? 'text-black dark:text-white' : 'text-neutral-500 hover:text-neutral-700 dark:text-neutral-400'}`}
                    >
                        Classic
                    </button>
                    <button
                        onClick={() => { setActivePack('arcade'); setDirection(0); }}
                        className={`relative z-10 w-[100px] px-4 py-2 rounded-full text-sm font-bold flex items-center justify-center gap-2 transition-colors ${activePack === 'arcade' ? 'text-black dark:text-white' : 'text-neutral-500 hover:text-neutral-700 dark:text-neutral-400'}`}
                    >
                        Arcade
                    </button>
                    <button
                        onClick={() => { setActivePack('demo'); setDirection(0); }}
                        className={`relative z-10 w-[100px] px-4 py-2 rounded-full text-sm font-bold flex items-center justify-center gap-2 transition-colors ${activePack === 'demo' ? 'text-black dark:text-white' : 'text-neutral-500 hover:text-neutral-700 dark:text-neutral-400'}`}
                    >
                        Labs 🧪
                    </button>
                </div>
            </div>

            {/* CARD AREA */}
            <div className="relative flex items-center gap-3">
                {/* Left arrow - HIDDEN ON MOBILE */}
                <button
                    onClick={handlePrev}
                    className="hidden sm:block flex-shrink-0 p-3 rounded-full bg-gray-100 dark:bg-white/10 border border-gray-200 dark:border-white/20 transition-all hover:bg-gray-200 dark:hover:bg-white/20 active:scale-95"
                >
                    <ChevronLeft className="w-5 h-5 text-gray-700 dark:text-white" />
                </button>

                {/* Card Container - Fixed Aspect Ratio */}
                <div
                    ref={containerRef}
                    // onWheel removed - attached via useEffect
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                    className="flex-1 relative aspect-square sm:aspect-[4/3] overscroll-x-none touch-pan-y" // Allow vertical scroll, handle horizontal swipe
                >
                    <AnimatePresence initial={false} custom={direction} mode="popLayout">
                        <motion.div
                            key={`${activePack}-${getActiveIndex()}`}
                            custom={direction}
                            variants={variants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ x: { type: 'spring', stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
                            className="w-full h-full"
                        >
                            <div id="vibe-card" className="w-full h-full relative group">
                                {activePack === 'classic' ? (
                                    themes[activeTheme] === 'build-in-public' ? (
                                        enhancedData ? <BuildInPublicCard data={enhancedData} username={username} date={date} /> : <div>Loading...</div>
                                    ) : themes[activeTheme] === 'comic-hero' ? (
                                        enhancedData ? <ComicBookCard data={enhancedData} username={username} date={date} /> : <div>Loading...</div>
                                    ) : themes[activeTheme] === 'daily-brief' ? (
                                        enhancedData ? <DailySummaryCard data={enhancedData} username={username} date={date} /> : <div>Loading...</div>
                                    ) : (
                                        <VibeCard
                                            data={data}
                                            username={username}
                                            date={date}
                                            theme={themes[activeTheme]}
                                        />
                                    )
                                ) : (
                                    renderDynamicCard()
                                )}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Right arrow - HIDDEN ON MOBILE */}
                <button
                    onClick={handleNext}
                    className="hidden sm:block flex-shrink-0 p-3 rounded-full bg-gray-100 dark:bg-white/10 border border-gray-200 dark:border-white/20 transition-all hover:bg-gray-200 dark:hover:bg-white/20 active:scale-95"
                >
                    <ChevronRight className="w-5 h-5 text-gray-700 dark:text-white" />
                </button>
            </div>

            {/* INDICATORS / DESCRIPTION */}
            <div className="text-center">
                <p className="text-sm font-mono text-neutral-500 dark:text-neutral-400 mb-2">
                    {activePack === 'classic' ? themeDescriptions[themes[activeTheme]] :
                        activePack === 'arcade' ? arcadeCards[activeArcadeIndex] :
                            demoCards[activeDemoIndex]}
                </p>

                {/* Dots */}
                <div className="flex justify-center gap-2">
                    {getCardsList().map((_, idx) => (
                        <div
                            key={idx}
                            className={`h-1.5 rounded-full transition-all duration-300 ${idx === getActiveIndex()
                                ? 'w-6 bg-accent-green'
                                : 'w-1.5 bg-neutral-300 dark:bg-neutral-700'
                                }`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};
