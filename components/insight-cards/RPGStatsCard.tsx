import React from 'react';
import { EnhancedCommitData } from '@/types';
import { Shield, Sword, Scroll, Zap, Skull, Crown, Code2, Flame, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

interface RPGStatsCardProps {
    data: EnhancedCommitData;
    username: string;
    date: Date;
}

export const RPGStatsCard: React.FC<RPGStatsCardProps> = ({ data, username, date }) => {
    // 🎲 Calculate RPG Stats
    const str = Math.min(100, Math.floor(data.commitCount * 4)); // Commits = Strength
    const int = Math.min(100, Math.floor((data.languageStats.length * 20))); // Languages = Intellect
    const dex = Math.min(100, Math.floor((data.repoStats.length * 15) + 30)); // Repos = Dexterity

    // Determine Class Title
    let charClass = "Novice";
    let ClassIcon = Code2;
    if (str > 80) { charClass = "Code Barbarian"; ClassIcon = Sword; }
    else if (int > 80) { charClass = "Grand Wizard"; ClassIcon = Scroll; }
    else if (dex > 80) { charClass = "Speedrunner"; ClassIcon = Zap; }
    else if (str > 50 && int > 50) { charClass = "Paladin"; ClassIcon = Shield; }

    if (data.commitCount === 0) { charClass = "Sleeping Villager"; ClassIcon = Skull; }

    const StatBar = ({ label, value, color, icon: Icon }: { label: string, value: number, color: string, icon: any }) => (
        <div className="group relative">
            <div className="flex justify-between items-center mb-1 text-[10px] uppercase font-bold tracking-wider text-amber-100/60 group-hover:text-amber-100 transition-colors">
                <span className="flex items-center gap-1"><Icon className="w-3 h-3" /> {label}</span>
                <span>{value}</span>
            </div>
            <div className="h-4 bg-black/50 border border-white/10 rounded overflow-hidden relative">
                {/* Background Grid */}
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(90deg, transparent 95%, rgba(0,0,0,0.5) 95%)', backgroundSize: '10% 100%' }}></div>

                {/* Fill */}
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${value}%` }}
                    transition={{ duration: 1, type: "spring" }}
                    className={`h-full ${color} relative`}
                >
                    <div className="absolute inset-0 bg-white/20" style={{ backgroundImage: 'linear-gradient(45deg,rgba(255,255,255,.15) 25%,transparent 25%,transparent 50%,rgba(255,255,255,.15) 50%,rgba(255,255,255,.15) 75%,transparent 75%,transparent)', backgroundSize: '1rem 1rem' }}></div>
                </motion.div>
            </div>
        </div>
    );

    return (
        <div className="w-full h-full flex items-center justify-center p-2 bg-[#101014]">
            {/* Main Card Container */}
            <div className="relative w-[340px] bg-[#1a1b26] border-2 border-[#a9b1d6]/20 rounded-xl overflow-hidden shadow-2xl text-[#a9b1d6]">

                {/* Header / Avatar Area */}
                <div className="relative h-28 bg-[#24283b] overflow-hidden border-b border-black/50">
                    <div className="absolute inset-0 opacity-30 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1b26] to-transparent"></div>

                    {/* Class Badge */}
                    <div className="absolute top-3 right-3">
                        <div className="w-8 h-8 rounded bg-black/40 border border-[#bb9af7]/30 flex items-center justify-center shadow-[0_0_15px_rgba(187,154,247,0.3)]">
                            <ClassIcon className="w-5 h-5 text-[#bb9af7]" />
                        </div>
                    </div>

                    <div className="absolute -bottom-8 left-6 flex items-end">
                        <div className="w-20 h-20 rounded-xl border-4 border-[#1a1b26] bg-[#1a1b26] shadow-xl relative z-10 overflow-hidden">
                            <img src={data.avatarUrl} className="w-full h-full object-cover" />
                        </div>
                        <div className="mb-9 ml-3 relative z-0">
                            <h2 className="text-white font-bold text-lg leading-none">{username}</h2>
                            <span className={`text-xs font-bold uppercase tracking-wider ${charClass.includes("Wizard") ? "text-blue-400" :
                                charClass.includes("Barbarian") ? "text-red-400" :
                                    "text-[#9ece6a]"
                                }`}>Lvl.{Math.floor(data.commitCount / 5) + 1} {charClass}</span>
                        </div>
                    </div>
                </div>

                {/* Body */}
                <div className="pt-10 p-5 space-y-5">

                    {/* Primary Stats */}
                    <div className="space-y-3">
                        <StatBar label="Strength (Commits)" value={str} color="bg-gradient-to-r from-red-600 to-red-400" icon={Sword} />
                        <StatBar label="Intellect (Langs)" value={int} color="bg-gradient-to-r from-blue-600 to-blue-400" icon={Crown} />
                        <StatBar label="Agility (Speed)" value={dex} color="bg-gradient-to-r from-emerald-600 to-emerald-400" icon={Zap} />
                    </div>

                    {/* Special Move Area */}
                    <div className="bg-black/30 rounded border border-white/5 p-3 flex gap-3 items-center">
                        <div className="w-8 h-8 rounded bg-[#ff9e64]/20 flex items-center justify-center border border-[#ff9e64]/50 text-[#ff9e64]">
                            <Flame className="w-5 h-5" />
                        </div>
                        <div>
                            <h4 className="text-white text-xs font-bold uppercase">Ultimate: Git Push -f</h4>
                            <p className="text-[10px] text-white/50 leading-tight">Deals {data.commitCount} damage to production. 50% chance to break build.</p>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="flex justify-between items-center pt-2 border-t border-white/5 text-[10px] uppercase font-bold text-white/30">
                        <div className="flex gap-1 items-center">
                            <Heart className="w-3 h-3 text-red-500 fill-red-500" />
                            <span>100% HP</span>
                        </div>
                        <span>EXP: {data.commitCount || 0}/1000</span>
                    </div>

                </div>

            </div>
        </div>
    );
};
