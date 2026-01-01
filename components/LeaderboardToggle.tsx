"use client";
import React, { useState } from 'react';
import { Trophy } from 'lucide-react';

interface LeaderboardToggleProps {
    onClick: () => void;
}

export const LeaderboardToggle: React.FC<LeaderboardToggleProps> = ({ onClick }) => {
    return (
        <button
            onClick={onClick}
            className="fixed top-4 right-16 sm:top-6 sm:right-20 p-2.5 sm:p-3 rounded-full bg-white/10 dark:bg-white/10 border border-white/20 hover:bg-white/20 dark:hover:bg-white/20 transition-all duration-300 backdrop-blur-md z-50 group"
            title="View Leaderboard"
        >
            <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700 dark:text-yellow-400 group-hover:scale-110 transition-transform" />
        </button>
    );
};
