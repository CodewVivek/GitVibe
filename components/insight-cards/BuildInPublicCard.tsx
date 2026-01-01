import React from 'react';
import { EnhancedCommitData } from '@/types';
import { BadgeCheck, Flame, Calendar, GitCommit } from 'lucide-react';

interface BuildInPublicCardProps {
    data: EnhancedCommitData;
    username: string;
    date: Date;
}

export const BuildInPublicCard: React.FC<BuildInPublicCardProps> = ({ data, username, date }) => {
    return (
        <div className="w-full h-full bg-white dark:bg-black text-black dark:text-white p-6 font-sans flex items-center justify-center">

            {/* Card Container */}
            <div className="w-full max-w-[340px] border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 shadow-sm flex flex-col gap-6 relative overflow-hidden bg-white dark:bg-black">


                {/* Profile Section */}
                <div className="flex items-center gap-3 relative z-10">
                    <div className="w-12 h-12 rounded-full overflow-hidden border border-neutral-200 dark:border-neutral-800">
                        <img src={data.avatarUrl} className="w-full h-full object-cover" />
                    </div>
                    <div>
                        <div className="flex items-center gap-1">
                            <h2 className="font-bold text-lg leading-none">{username}</h2>
                            <BadgeCheck className="w-4 h-4 text-blue-500 fill-blue-500 text-white" />
                        </div>
                        <p className="text-sm text-neutral-500">Building in public 🚀</p>
                    </div>
                </div>

                {/* Main Metric */}
                <div className="space-y-1 relative z-10">
                    <p className="text-xs uppercase font-bold text-neutral-400 tracking-wider">Daily Updates</p>
                    <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-black tracking-tight">{data.commitCount}</span>
                        <span className="text-lg text-neutral-500 font-medium">commits shipped</span>
                    </div>
                </div>

                {/* Grid Stats */}
                <div className="grid grid-cols-2 gap-3 relative z-10">
                    <div className="bg-neutral-50 dark:bg-neutral-900 rounded-lg p-3 space-y-1">
                        <div className="flex items-center gap-2 text-orange-500">
                            <Flame className="w-4 h-4" />
                            <span className="text-xs font-bold uppercase">Streak</span>
                        </div>
                        <p className="text-xl font-bold">12 days</p>
                    </div>
                    <div className="bg-neutral-50 dark:bg-neutral-900 rounded-lg p-3 space-y-1">
                        <div className="flex items-center gap-2 text-purple-500">
                            <GitCommit className="w-4 h-4" />
                            <span className="text-xs font-bold uppercase">Total</span>
                        </div>
                        <p className="text-xl font-bold">1,243</p>
                    </div>
                </div>


                {/* Date Stamp */}
                <div className="flex items-center gap-1 text-xs text-neutral-400 mt-auto border-t border-neutral-100 dark:border-neutral-800 pt-4">
                    <Calendar className="w-3 h-3" />
                    <span>{date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    <span>&middot;</span>
                    <span>GitVibe Analytics</span>
                </div>

            </div>
        </div>
    );
};
