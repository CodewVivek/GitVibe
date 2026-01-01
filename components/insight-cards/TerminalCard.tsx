import React, { useEffect, useState } from 'react';
import { EnhancedCommitData } from '@/types';
import { Terminal } from 'lucide-react';

interface TerminalCardProps {
    data: EnhancedCommitData;
    username: string;
    date: Date;
}

export const TerminalCard: React.FC<TerminalCardProps> = ({ data, username, date }) => {
    // Typing effect state
    const [lines, setLines] = useState<string[]>([]);

    useEffect(() => {
        const bootSequence = [
            `> CONNECTING TO HOST ${username.toUpperCase()}...`,
            `> ESTABLISHING SECURE CONNECTION... OK`,
            `> LOADING GIT_VIBE_CORE_V2...`,
            `> SCANNING REPOSITORIES...`,
            `> PULLING COMMIT DATA...`,
            `> ANALYSIS COMPLETE.`,
            `> --------------------------------`,
            `> USER: @${username}`,
            `> DATE: ${date.toISOString().split('T')[0]}`,
            `> STATUS: ${data.grindScore.toUpperCase()}`,
            `> TOTAL_COMMITS: ${data.commitCount}`,
            `> --------------------------------`,
            `> TOP ACTIVITY:`,
        ];

        data.repoStats.slice(0, 3).forEach(repo => {
            bootSequence.push(`  + ${repo.name} [${repo.commits} upd]`);
        });

        bootSequence.push(`> _`);

        setLines([]);
        let i = 0;
        const timer = setInterval(() => {
            if (i < bootSequence.length) {
                setLines(prev => [...prev, bootSequence[i]]);
                i++;
            } else {
                clearInterval(timer);
            }
        }, 150); // Typing speed

        return () => clearInterval(timer);
    }, [data, username, date]);

    return (
        <div className="w-full h-full bg-black text-[#00ff41] font-mono p-4 relative overflow-hidden flex flex-col">
            {/* CRT Effects */}
            <div className="absolute inset-0 z-20 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] pointer-events-none"></div>
            <div className="absolute inset-0 z-30 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.9)]"></div>

            {/* Flicker Animation */}
            <div className="absolute inset-0 bg-white opacity-[0.02] animate-pulse pointer-events-none z-10"></div>

            <div className="relative z-10 h-full flex flex-col">
                {/* Header Bar */}
                <div className="flex justify-between items-center border-b border-[#00ff41] pb-2 mb-2 opacity-80 text-xs">
                    <div className="flex items-center gap-2">
                        <Terminal className="w-4 h-4" />
                        <span>BASH -- 80x24</span>
                    </div>
                    <span>{date.toLocaleTimeString()}</span>
                </div>

                {/* Terminal Body */}
                <div className="flex-1 overflow-hidden text-sm leading-relaxed tracking-wider">
                    {lines.map((line, idx) => (
                        <div key={idx} className={`${idx === lines.length - 1 ? 'animate-pulse' : ''} drop-shadow-[0_0_5px_rgba(0,255,65,0.5)]`}>
                            {line}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
