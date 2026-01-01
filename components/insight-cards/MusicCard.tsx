import React, { useState, useEffect, useRef } from 'react';
import { EnhancedCommitData } from '@/types';
import { Disc, Play, Pause, SkipBack, SkipForward, Repeat, Shuffle, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface MusicCardProps {
    data: EnhancedCommitData;
    username: string;
    date: Date;
}

interface Track {
    trackName: string;
    artistName: string;
    artworkUrl100: string;
    previewUrl: string;
}

export const MusicCard: React.FC<MusicCardProps> = ({ data, username, date }) => {
    const [tracks, setTracks] = useState<Track[]>([]);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
    const [progress, setProgress] = useState(0);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isShuffle, setIsShuffle] = useState(false);
    const [isMuted, setIsMuted] = useState(false);

    // Fetch Music from iTunes API on mount
    useEffect(() => {
        const fetchMusic = async () => {
            try {
                const queries = [
                    'The Weeknd Popular',
                    'The Weeknd After Hours',
                    'Whethan Money on the Dash',
                    'Wiz Khalifa Show Me Love',
                    'F1 Lose My Mind',
                    'The Weeknd Blinding Lights',
                    'Kendrick Lamar DNA',
                    'Skrillex Quest For Fire',
                    'Imagine Dragons Believer',
                    'J Cole No Role Modelz',
                    'Nujabes Aruarian Dance',
                    'Frank Ocean Pink + White',
                    'Glass Animals Heat Waves',
                    'Travis Scott Sicko Mode',
                    'Post Malone Circles',
                    'Drake Passionfruit',
                    'Eminem Lose Yourself',
                    'Interworld Metamorphosis',
                    'Kordhell Murder In My Mind',
                    'MoonDeity Neon Blade',
                    'DVRST Close Eyes'
                ];

                const requests = queries.map(q =>
                    fetch(`/api/music?term=${encodeURIComponent(q)}`)
                        .then(res => res.json())
                );

                const results = await Promise.all(requests);
                const specificTracks = results.flatMap(data => data.results || []);

                if (specificTracks.length > 0) {
                    setTracks(specificTracks);
                }
            } catch (e) {
                console.error("Failed to fetch music", e);
            }
        };
        fetchMusic();
    }, []);

    // Handle Playback
    useEffect(() => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.play().catch(e => console.log("Autoplay blocked", e));
            } else {
                audioRef.current.pause();
            }
        }
    }, [isPlaying, currentTrackIndex]);

    // Handle Mute
    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.muted = isMuted;
        }
    }, [isMuted]);

    // Update Progress
    const handleTimeUpdate = () => {
        if (audioRef.current) {
            const percent = (audioRef.current.currentTime / audioRef.current.duration) * 100;
            setProgress(percent || 0);
        }
    };

    const handleNext = () => {
        if (isShuffle) {
            let nextIndex = Math.floor(Math.random() * tracks.length);
            // Avoid repeating same song if possible
            if (nextIndex === currentTrackIndex && tracks.length > 1) {
                nextIndex = (nextIndex + 1) % tracks.length;
            }
            setCurrentTrackIndex(nextIndex);
        } else {
            setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
        }
        setIsPlaying(true);
    };

    const handlePrev = () => {
        if (audioRef.current && audioRef.current.currentTime > 3) {
            // If song played more than 3s, restart it
            audioRef.current.currentTime = 0;
        } else {
            setCurrentTrackIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
        }
        setIsPlaying(true);
    };

    const togglePlay = () => {
        setIsPlaying(!isPlaying);
    };

    const toggleShuffle = () => {
        setIsShuffle(!isShuffle);
    };

    const toggleMute = () => {
        setIsMuted(!isMuted);
    };

    const currentTrack = tracks[currentTrackIndex];

    // Fallback if loading
    if (tracks.length === 0) {
        return (
            <div className="w-full h-full bg-neutral-900 flex items-center justify-center text-white">
                <div className="animate-pulse flex flex-col items-center gap-2">
                    <Disc className="w-8 h-8 animate-spin" />
                    <span className="text-xs">Loading Beats...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full h-full relative overflow-hidden bg-neutral-900 text-white flex flex-col p-6">

            <audio
                ref={audioRef}
                src={currentTrack.previewUrl}
                onTimeUpdate={handleTimeUpdate}
                onEnded={handleNext}
            />

            {/* Blurry Background */}
            <div className="absolute inset-0 z-0">
                <img src={currentTrack.artworkUrl100} alt="BG" className="w-full h-full object-cover opacity-30 blur-3xl scale-150 transition-opacity duration-1000" />
                <div className="absolute inset-0 bg-black/40"></div>
            </div>

            {/* AI Lyrics / Summary Layer */}
            <div className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden pointer-events-none">
                {/* Top Fade */}
                <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-neutral-900 via-neutral-900/80 to-transparent z-10"></div>

                <div
                    className="w-[70%] text-center font-bold text-lg sm:text-xl leading-8 text-white/30 whitespace-pre-line select-none blur-[0.5px]"
                    style={{
                        transform: 'translateY(50%)',
                        animation: `scrollLyrics 30s linear infinite`,
                        animationPlayState: isPlaying ? 'running' : 'paused'
                    }}
                >
                    {data.summary || "Generating code vibes...\nParsing commits...\nExtracting rhythm...\nCompiling daily mix...\n(No AI Summary Available)"}
                </div>

                <style jsx>{`
                    @keyframes scrollLyrics {
                        from { transform: translateY(50%); }
                        to { transform: translateY(-100%); }
                    }
                `}</style>

                {/* Bottom Fade */}
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-neutral-900 via-neutral-900/80 to-transparent z-10"></div>
            </div>

            <div className="relative z-10 flex flex-col h-full gap-4">

                {/* Header */}
                <div className="flex justify-between items-center text-[10px] uppercase tracking-widest opacity-70">
                    <span>GITVIBE FM</span>
                    <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> COMMITS</span>
                    <span>{username}'s Station</span>
                </div>

                {/* Album Art Area */}
                <div className="flex-1 flex items-center justify-center py-2 relative">
                    <motion.div
                        animate={{ rotate: isPlaying ? 360 : 0 }}
                        transition={{ duration: 8, repeat: Infinity, ease: "linear", repeatType: "loop" }}
                        style={{ rotate: 0 }} // Reset if stopped? Framer handles this via animate prop
                        className="w-40 h-40 rounded-full border-4 border-neutral-800 shadow-2xl relative bg-black flex items-center justify-center overflow-hidden"
                    >
                        <img src={currentTrack.artworkUrl100} className="absolute inset-0 w-full h-full object-cover opacity-80" />
                        {/* Vinyl Center */}
                        <div className="w-12 h-12 rounded-full bg-neutral-900 border-2 border-neutral-700 z-10 flex items-center justify-center">
                            <div className="w-2 h-2 rounded-full bg-black"></div>
                        </div>
                        {/* Vinyl Grooves */}
                        <div className="absolute inset-0 rounded-full border-[12px] border-transparent border-t-white/5 border-b-white/5 pointer-events-none"></div>
                    </motion.div>

                    {/* Visualizer bars (Fake) */}
                    {isPlaying && (
                        <div className="absolute bottom-0 right-0 left-0 flex justify-center gap-[2px] h-8 items-end opacity-50">
                            {[...Array(20)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    animate={{ height: ['20%', '100%', '20%'] }}
                                    transition={{ duration: 0.5 + Math.random(), repeat: Infinity }}
                                    className="w-1 bg-green-500 rounded-t"
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Track Info */}
                <div className="space-y-1 text-center sm:text-left">
                    <h2 className="text-xl font-bold truncate leading-tight drop-shadow-md">{currentTrack.trackName}</h2>
                    <p className="text-sm opacity-80 truncate">{currentTrack.artistName}</p>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2 group">
                    <div className="h-1 bg-white/20 rounded-full overflow-hidden cursor-pointer" onClick={(e) => {
                        // Simple seek stub
                        const rect = e.currentTarget.getBoundingClientRect();
                        const x = e.clientX - rect.left;
                        const p = x / rect.width;
                        if (audioRef.current) audioRef.current.currentTime = p * 30;
                    }}>
                        <div className="h-full bg-green-500 rounded-full relative" style={{ width: `${progress}%` }}>
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </div>
                    </div>
                </div>

                {/* Player Controls */}
                <div className="flex justify-between items-center px-4 pt-1">
                    <button
                        onClick={toggleShuffle}
                        className={`transition-colors ${isShuffle ? 'text-green-500 opacity-100' : 'opacity-50 hover:opacity-100'}`}
                    >
                        <Shuffle className="w-4 h-4" />
                    </button>

                    <button onClick={handlePrev} className="hover:scale-110 transition-transform active:scale-95">
                        <SkipBack className="w-6 h-6 fill-current" />
                    </button>

                    <button
                        onClick={togglePlay}
                        className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform active:scale-95 shadow-lg shadow-white/20"
                    >
                        {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-1" />}
                    </button>

                    <button onClick={handleNext} className="hover:scale-110 transition-transform active:scale-95">
                        <SkipForward className="w-6 h-6 fill-current" />
                    </button>

                    <button
                        onClick={toggleMute}
                        className={`transition-colors ${isMuted ? 'text-red-500 opacity-100' : 'opacity-50 hover:opacity-100'}`}
                    >
                        {isMuted ? <Volume2 className="w-4 h-4 text-red-500" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                </div>
            </div>

        </div>
    );
};

