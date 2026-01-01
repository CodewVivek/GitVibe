import React from 'react';
import { EnhancedCommitData } from '@/types';
import { motion } from 'framer-motion';

interface OrbitCardProps {
    data: EnhancedCommitData;
    username: string;
    date: Date;
}

export const OrbitCard: React.FC<OrbitCardProps> = ({ data, username, date }) => {
    // Top Repos as planets (limit to 5)
    // We want diverse orbits (radius) and speeds (duration)
    const planets = data.repoStats.slice(0, 5).map((repo, i) => {
        const radius = 60 + (i * 25); // Increasing distance
        const size = Math.max(10, Math.min(30, repo.commits));
        const duration = 10 + (i * 5); // Outer planets move slower
        const delay = i * 2;
        const color = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#FF9F43', '#A8D8EA'][i % 5];
        return { ...repo, radius, size, duration, delay, color };
    });

    return (
        <div className="w-full h-full bg-[#0a0a0a] relative overflow-hidden flex items-center justify-center font-sans tracking-tight">

            {/* Starfield Background */}
            <div className="absolute inset-0 z-0">
                {[...Array(50)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute bg-white rounded-full"
                        style={{
                            width: Math.random() * 2 + 1,
                            height: Math.random() * 2 + 1,
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            opacity: Math.random() * 0.5 + 0.1
                        }}
                        animate={{ opacity: [0.1, 0.8, 0.1] }}
                        transition={{ duration: Math.random() * 3 + 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                ))}
            </div>

            {/* Solar System Container */}
            <div className="relative z-10 w-full h-full flex items-center justify-center">

                {/* The Sun (User) */}
                <motion.div
                    animate={{ scale: [1, 1.1, 1], rotate: 360 }}
                    transition={{
                        scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                        rotate: { duration: 60, repeat: Infinity, ease: "linear" }
                    }}
                    className="w-20 h-20 rounded-full relative z-20 shadow-[0_0_50px_rgba(255,100,0,0.4)]"
                >
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-orange-400 to-red-600 animate-pulse"></div>
                    <img src={data.avatarUrl} className="absolute inset-[2px] w-[calc(100%-4px)] h-[calc(100%-4px)] rounded-full object-cover border-2 border-orange-200" />
                </motion.div>

                {/* Orbits & Planets */}
                {planets.map((planet, i) => (
                    <div
                        key={i}
                        className="absolute rounded-full border border-white/5"
                        style={{
                            width: planet.radius * 2,
                            height: planet.radius * 2,
                        }}
                    >
                        <motion.div
                            className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center group"
                            style={{
                                width: planet.size + 10, // Hit area
                                height: planet.size + 10
                            }}
                            animate={{ rotate: 360 }}
                        // We rotate the container around the center!
                        // Wait, standard CSS rotation rotates element in place.
                        // To orbit, we need to rotate the PARENT container?
                        // Actually, simpler: Rotate the whole orbit ring? No, that stretches if oval.
                        // Standard way: animate "rotate" of a parent wrapper that is centered.
                        >
                            {/* Wait, the loop approach above generates static rings. We need separate animation wrappers for each planet. */}
                        </motion.div>
                    </div>
                ))}

                {/* Correct generic orbit implementation */}
                {planets.map((planet, i) => (
                    <motion.div
                        key={`orbit-${i}`}
                        className="absolute flex items-center justify-center pointer-events-none"
                        style={{ width: planet.radius * 2, height: planet.radius * 2 }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: planet.duration, repeat: Infinity, ease: "linear", delay: -Math.random() * 10 }}
                    >
                        {/* Planet Graphic (positioned at top of ring) */}
                        <div
                            className="absolute -top-[6px] pointer-events-auto cursor-pointer group"
                        >
                            <motion.div
                                className="rounded-full shadow-[0_0_10px_rgba(255,255,255,0.3)] relative"
                                style={{
                                    width: planet.size,
                                    height: planet.size,
                                    backgroundColor: planet.color
                                }}
                                whileHover={{ scale: 1.5 }}
                            >
                                {/* Label on Hover */}
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white/20 backdrop-blur-md px-2 py-1 rounded text-[10px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity text-white border border-white/30">
                                    {planet.name} ({planet.commits})
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                ))}

                {/* Static Orbit Lines (Visual only) */}
                {planets.map((planet, i) => (
                    <div
                        key={`ring-${i}`}
                        className="absolute rounded-full border border-white/5 pointer-events-none"
                        style={{
                            width: planet.radius * 2,
                            height: planet.radius * 2,
                        }}
                    />
                ))}

            </div>

            {/* Footer Stats */}
            <div className="absolute bottom-4 left-0 right-0 text-center text-white/40 text-xs tracking-[0.2em] font-light uppercase">
                <span>Galaxy of {username}</span>
            </div>

        </div>
    );
};
