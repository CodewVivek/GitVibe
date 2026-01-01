"use client";
import React, { useState } from 'react';
import { TopRepo } from '@/lib/githubUtils';
import { Star, GitFork, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

interface TopReposCarouselProps {
    repos: TopRepo[];
    username: string;
}

const languageColors: Record<string, string> = {
    JavaScript: '#f1e05a',
    TypeScript: '#3178c6',
    Python: '#3572A5',
    Java: '#b07219',
    Go: '#00ADD8',
    Rust: '#dea584',
    Ruby: '#701516',
    PHP: '#4F5D95',
    C: '#555555',
    'C++': '#f34b7d',
    'C#': '#178600',
    Swift: '#ffac45',
    Kotlin: '#A97BFF',
    Dart: '#00B4AB',
    HTML: '#e34c26',
    CSS: '#563d7c',
};

export const TopReposCarousel: React.FC<TopReposCarouselProps> = ({ repos, username }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    if (repos.length === 0) {
        return null;
    }

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % repos.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + repos.length) % repos.length);
    };

    const currentRepo = repos[currentIndex];
    const languageColor = currentRepo.language ? languageColors[currentRepo.language] || '#8b949e' : '#8b949e';

    return (
        <div className="w-full max-w-2xl mx-auto px-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-3 flex items-center justify-between">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-500" />
                    Top Repositories
                </h3>
                <span className="text-sm text-gray-500 dark:text-gray-400 font-mono">
                    {currentIndex + 1} / {repos.length}
                </span>
            </div>

            <div className="relative bg-white dark:bg-neutral-900 rounded-xl border border-gray-200 dark:border-white/10 p-6 shadow-lg">
                {/* Navigation Arrows */}
                {repos.length > 1 && (
                    <>
                        <button
                            onClick={prevSlide}
                            className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 transition-all z-10"
                            aria-label="Previous repository"
                        >
                            <ChevronLeft className="w-5 h-5 text-gray-700 dark:text-white" />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 transition-all z-10"
                            aria-label="Next repository"
                        >
                            <ChevronRight className="w-5 h-5 text-gray-700 dark:text-white" />
                        </button>
                    </>
                )}

                {/* Repo Content */}
                <div className="px-8">
                    {/* Repo Name */}
                    <a
                        href={currentRepo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 mb-3 hover:text-accent-green transition-colors"
                    >
                        <h4 className="text-xl font-bold text-gray-900 dark:text-white font-mono">
                            {currentRepo.name}
                        </h4>
                        <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>

                    {/* Description */}
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2 min-h-[2.5rem]">
                        {currentRepo.description || 'No description provided'}
                    </p>

                    {/* Stats */}
                    <div className="flex items-center gap-4 flex-wrap">
                        {/* Language */}
                        {currentRepo.language && (
                            <div className="flex items-center gap-2">
                                <div
                                    className="w-3 h-3 rounded-full"
                                    style={{ backgroundColor: languageColor }}
                                />
                                <span className="text-sm text-gray-700 dark:text-gray-300 font-mono">
                                    {currentRepo.language}
                                </span>
                            </div>
                        )}

                        {/* Stars */}
                        <div className="flex items-center gap-1.5 text-gray-700 dark:text-gray-300">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-mono">{currentRepo.stars.toLocaleString()}</span>
                        </div>

                        {/* Forks */}
                        <div className="flex items-center gap-1.5 text-gray-700 dark:text-gray-300">
                            <GitFork className="w-4 h-4" />
                            <span className="text-sm font-mono">{currentRepo.forks.toLocaleString()}</span>
                        </div>
                    </div>
                </div>

                {/* Dots Indicator */}
                {repos.length > 1 && (
                    <div className="flex justify-center gap-2 mt-6">
                        {repos.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`w-2 h-2 rounded-full transition-all ${index === currentIndex
                                        ? 'bg-accent-green w-6'
                                        : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
                                    }`}
                                aria-label={`Go to repository ${index + 1}`}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
