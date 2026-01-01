import React from 'react';
import { EnhancedCommitData } from '@/types';
import { Cloud, Moon, Sun } from 'lucide-react';

interface SkylineCardProps {
    data: EnhancedCommitData;
    username: string;
    date: Date;
}

export const SkylineCard: React.FC<SkylineCardProps> = ({ data, username, date }) => {
    // Generate building heights based on repo activity
    // We normalize heights to a percentage of the container
    const buildings = data.repoStats.length > 0 ? data.repoStats : [{ name: 'No Activity', commits: 5 }];

    // Fill empty slots if few repos to make a nice skyline
    const displayBuildings = buildings.slice(0, 6);
    while (displayBuildings.length < 6) {
        displayBuildings.push({ name: '', commits: Math.floor(Math.random() * 5) + 2 });
    }

    const maxCommits = Math.max(...displayBuildings.map(b => b.commits), 10);

    const isNight = date.getHours() > 18 || date.getHours() < 6;

    return (
        <div className={`w-full h-full relative overflow-hidden flex flex-col justify-end ${isNight ? 'bg-[#0f172a]' : 'bg-[#bae6fd]'}`}>

            {/* Sky Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-b ${isNight ? 'from-[#020617] to-[#1e293b]' : 'from-[#38bdf8] to-[#bae6fd]'} opacity-80`}></div>

            {/* Celestial Body */}
            <div className={`absolute top-8 right-8 ${isNight ? 'text-yellow-100' : 'text-yellow-400'}`}>
                {isNight ? <Moon className="w-12 h-12 fill-current opacity-80" /> : <Sun className="w-16 h-16 fill-current opacity-90" />}
            </div>

            {/* Clouds (Static for now, could animate) */}
            <div className="absolute top-12 left-8 text-white/30"><Cloud className="w-16 h-16 fill-current" /></div>
            <div className="absolute top-20 left-32 text-white/20 scale-75"><Cloud className="w-16 h-16 fill-current" /></div>

            {/* Content Overlay */}
            <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-start text-white">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight drop-shadow-md">@{username}</h2>
                    <p className="text-xs opacity-80 uppercase tracking-widest font-semibold">{data.activeHours || 'Day'} City</p>
                </div>
                <div className="text-right">
                    <span className="text-4xl font-black block leading-none drop-shadow-md">{data.commitCount}</span>
                    <span className="text-[10px] uppercase opacity-80">Commits Built</span>
                </div>
            </div>

            {/* The City - Layer 1 (Background Buildings) */}
            <div className="absolute bottom-0 left-0 right-0 flex items-end justify-around px-2 opacity-40 grayscale">
                {displayBuildings.map((b, i) => (
                    <div
                        key={`bg-${i}`}
                        className="w-12 bg-neutral-800 mx-1"
                        style={{ height: `${(b.commits / maxCommits) * 40 + 20}%` }}
                    ></div>
                ))}
            </div>

            {/* The City - Layer 2 (Foreground Buildings) */}
            <div className="relative z-0 flex items-end justify-center gap-1 w-full px-4 h-[60%] border-b-8 border-neutral-900">
                {displayBuildings.map((building, idx) => {
                    const heightPercent = Math.max(15, (building.commits / maxCommits) * 80);
                    // Generate random windows grid
                    const windows = Array(Math.floor(heightPercent / 10)).fill(0).map(() =>
                        Array(3).fill(0).map(() => Math.random() > 0.5)
                    );

                    return (
                        <div
                            key={idx}
                            className="flex-1 max-w-[50px] bg-neutral-800 border-x border-neutral-900 shadow-2xl relative group transition-all duration-500 hover:bg-neutral-700 hover:z-10 hover:scale-105"
                            style={{ height: `${heightPercent}%` }}
                        >
                            {/* Windows */}
                            <div className="w-full h-full p-1 flex flex-col gap-1 overflow-hidden">
                                {windows.map((row, rIdx) => (
                                    <div key={rIdx} className="flex gap-1 justify-center">
                                        {row.map((isOn, wIdx) => (
                                            <div
                                                key={wIdx}
                                                className={`w-2 h-2 rounded-[1px] ${isOn ? (isNight ? 'bg-yellow-200/60' : 'bg-blue-200/80') : 'bg-black/20'}`}
                                            />
                                        ))}
                                    </div>
                                ))}
                            </div>

                            {/* Label on Hover */}
                            {building.name && (
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity shadow-lg font-bold">
                                    {building.name} ({building.commits})
                                    <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-2 h-2 bg-white rotate-45"></div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Water Reflection / Ground */}
            <div className={`h-12 w-full ${isNight ? 'bg-[#0f172a]' : 'bg-[#7dd3fc]'}`}>
                {/* Simple reflection effect could go here */}
            </div>

        </div>
    );
};
