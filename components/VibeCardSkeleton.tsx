import React from 'react';

export const VibeCardSkeleton: React.FC = () => {
    return (
        <div className="w-full max-w-2xl aspect-video rounded-xl border border-neutral-300 dark:border-white/10 p-4 sm:p-6 md:p-8 shadow-2xl relative overflow-hidden bg-gradient-to-br from-neutral-200 to-neutral-100 dark:from-neutral-900 dark:to-black">
            {/* Shimmer overlay */}
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="relative h-full flex flex-col justify-between">
                {/* Header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
                    <div className="flex items-center gap-3 sm:gap-4">
                        {/* Avatar skeleton */}
                        <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-neutral-300 dark:bg-white/10 animate-pulse" />
                        <div>
                            {/* Username skeleton */}
                            <div className="h-6 sm:h-7 w-32 bg-neutral-300 dark:bg-white/10 rounded animate-pulse mb-2" />
                            {/* Date skeleton */}
                            <div className="h-4 w-24 bg-neutral-300 dark:bg-white/10 rounded animate-pulse" />
                        </div>
                    </div>
                    {/* Badge skeleton */}
                    <div className="h-8 w-32 bg-neutral-300 dark:bg-white/10 rounded-full animate-pulse" />
                </div>

                {/* Main stat skeleton */}
                <div className="flex items-baseline gap-2 sm:gap-4 mt-4 sm:mt-8">
                    <div className="h-16 sm:h-20 md:h-24 w-32 sm:w-40 bg-neutral-300 dark:bg-white/10 rounded animate-pulse" />
                    <div className="h-6 sm:h-7 w-40 bg-neutral-300 dark:bg-white/10 rounded animate-pulse" />
                </div>

                {/* Repos skeleton */}
                <div className="mt-auto">
                    <div className="h-4 w-32 bg-neutral-300 dark:bg-white/10 rounded animate-pulse mb-3" />
                    <div className="flex flex-wrap gap-2">
                        <div className="h-8 w-24 bg-neutral-300 dark:bg-white/10 rounded-md animate-pulse" />
                        <div className="h-8 w-28 bg-neutral-300 dark:bg-white/10 rounded-md animate-pulse" />
                        <div className="h-8 w-20 bg-neutral-300 dark:bg-white/10 rounded-md animate-pulse" />
                    </div>

                    {/* Footer skeleton */}
                    <div className="flex justify-between items-end mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-neutral-300 dark:border-white/10">
                        <div className="h-4 w-24 bg-neutral-300 dark:bg-white/10 rounded animate-pulse" />
                        <div className="h-3 w-32 bg-neutral-300 dark:bg-white/10 rounded animate-pulse" />
                    </div>
                </div>
            </div>
        </div>
    );
};
