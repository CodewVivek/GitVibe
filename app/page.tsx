"use client";

import React, { useState } from 'react';
import { HeroSection } from '@/components/HeroSection';
import { NowShippingFeed } from '@/components/NowShippingFeed';
import { ShootingStars } from '@/components/ui/shooting-stars';
import { StarsBackground } from '@/components/ui/stars-background';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [username, setUsername] = useState('');
  const [date, setDate] = useState(new Date());
  const router = useRouter();

  const handleGenerate = () => {
    if (!username.trim()) return;
    const dateStr = date.toLocaleDateString('en-CA');
    router.push(`/${username}?date=${dateStr}`);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-background text-foreground selection:bg-accent-green/30 relative overflow-hidden pb-24">
      <div className="fixed bottom-0 left-0 right-0 z-[100]">
        <NowShippingFeed />
      </div>

      <div className="hidden dark:block">
        <StarsBackground className="z-0" starDensity={0.0002} />
        <ShootingStars className="z-0" />
      </div>

      <div className="w-full max-w-4xl flex flex-col items-center mb-12 relative z-10">
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tighter mb-4 text-center">
          Git<span className="text-accent-green">Vibe</span>
        </h1>
        <p className="text-sm sm:text-base md:text-lg opacity-60 font-mono text-center max-w-md px-4">
          Turn your daily coding grind into <span className="text-accent-blue">social proof</span>.
        </p>
      </div>

      <div className="w-full max-w-xl relative z-10">
        <HeroSection
          username={username}
          setUsername={setUsername}
          date={date}
          setDate={setDate}
          onGenerate={handleGenerate}
          loading={false}
        />
      </div>

      <footer className="mt-auto pt-12 pb-16 text-neutral-500 dark:text-neutral-600 text-xs font-mono text-center relative z-10">
        Featured on <a href="https://launchit.site" target="_blank" rel="noopener noreferrer">Launchit.site</a>
      </footer>
    </main>
  );
}