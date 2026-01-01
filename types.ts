export type GrindScore = "Rest Day 💤" | "Steady Shipping ⚓" | "Flow State 🌊" | "God Mode 🔥";

export type CardTheme = "cyber" | "minimal" | "gradient" | "terminal" | "glass" | "build-in-public" | "comic-hero" | "daily-brief";

export type CardPack = "summary" | "insights";

export interface ThemeConfig {
    name: string;
    description: string;
    icon: string;
}

// Enhanced data for Pack 2 cards
export interface CommitTimeStats {
    morning: number;    // 6am-12pm
    afternoon: number;  // 12pm-6pm
    evening: number;    // 6pm-12am
    night: number;      // 12am-6am
}

export interface LanguageStat {
    name: string;
    percentage: number;
    color: string;
    bytes: number;
}

export interface RepoStat {
    name: string;
    commits: number;
}

export interface FileTypeStat {
    extension: string;
    count: number;
}

export interface CommitSizeStats {
    small: number;      // 1-10 lines
    medium: number;     // 11-50 lines
    large: number;      // 51-200 lines
    massive: number;    // 200+ lines
}

export interface EnhancedCommitData {
    // Existing Pack 1 data
    commitCount: number;
    repoNames: string[];
    topMessages: string[];
    grindScore: GrindScore;
    avatarUrl: string;

    // New Pack 2 data
    commitsByTime: CommitTimeStats;
    languageStats: LanguageStat[];
    repoStats: RepoStat[];
    fileTypes: FileTypeStat[];
    commitSizes: CommitSizeStats;
    linesAdded: number;
    linesDeleted: number;
    filesChanged: number;
    estimatedTimeSpent: number; // in hours
    activeHours: string; // "Morning", "Afternoon" etc
    summary?: string; // AI-generated daily summary
    currentStreak: number; // Consecutive days with commits
}
