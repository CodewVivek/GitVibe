export interface LeaderboardEntry {
    username: string;
    commitCount: number;
    avatarUrl: string;
    grindScore: string;
    timestamp: number;
    date: string;
}

const LEADERBOARD_KEY = 'gitvibe_leaderboard';
const MAX_ENTRIES = 50;
const HOURS_24 = 24 * 60 * 60 * 1000;

export function saveToLeaderboard(entry: Omit<LeaderboardEntry, 'timestamp'>): void {
    if (typeof window === 'undefined') return;

    const existing = getLeaderboard();
    const newEntry: LeaderboardEntry = {
        ...entry,
        timestamp: Date.now(),
    };

    // Remove ALL old entries for this user (keep only latest)
    const filtered = existing.filter(e => e.username !== entry.username);

    // Add new entry and sort by commit count
    const updated = [...filtered, newEntry]
        .sort((a, b) => b.commitCount - a.commitCount)
        .slice(0, MAX_ENTRIES);

    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(updated));

    // Dispatch custom event for real-time UI updates
    window.dispatchEvent(new CustomEvent('gitvibe_ship', { detail: newEntry }));
}

export function getLeaderboard(timeFilter: '24h' | 'today' = '24h'): LeaderboardEntry[] {
    if (typeof window === 'undefined') return [];

    try {
        const stored = localStorage.getItem(LEADERBOARD_KEY);
        if (!stored) return [];

        const entries: LeaderboardEntry[] = JSON.parse(stored);
        const now = new Date();

        // Filter based on time
        const filtered = entries.filter(entry => {
            const entryDate = new Date(entry.date);

            if (timeFilter === '24h') {
                // Check if the GitHub activity date is within last 24 hours
                const hoursDiff = (now.getTime() - entryDate.getTime()) / (1000 * 60 * 60);
                return hoursDiff <= 24;
            } else {
                // Today in local timezone
                const today = now.toLocaleDateString('en-CA');
                return entry.date === today;
            }
        });

        // Sort by commit count
        return filtered.sort((a, b) => b.commitCount - a.commitCount);
    } catch (error) {
        console.error('Error reading leaderboard:', error);
        return [];
    }
}

export function clearLeaderboard(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(LEADERBOARD_KEY);
}
