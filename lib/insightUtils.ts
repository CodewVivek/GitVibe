import {
    EnhancedCommitData,
    CommitTimeStats,
    LanguageStat,
    RepoStat,
    FileTypeStat,
    CommitSizeStats,
    GrindScore
} from "@/types";

const languageColors: Record<string, string> = {
    JavaScript: '#f1e05a',
    TypeScript: '#3178c6',
    Python: '#3572A5',
    Java: '#b07219',
    Go: '#00ADD8',
    Rust: '#dea584',
    Ruby: '#701516',
    PHP: '#4F5D95',
    C: '#555555',
    'C++': '#f34b7d',
    'C#': '#178600',
    Swift: '#ffac45',
    Kotlin: '#A97BFF',
    Dart: '#00B4AB',
    HTML: '#e34c26',
    CSS: '#563d7c',
};

export async function analyzeEnhancedCommits(rawData: any): Promise<EnhancedCommitData> {
    const commits = rawData.commits || [];
    const profile = rawData.profile;

    // Basic stats
    const commitCount = commits.length;
    const messages: string[] = [];
    const repoSet = new Set<string>();
    const repoCommitMap = new Map<string, number>();

    // Time analysis
    const timeStats: CommitTimeStats = {
        morning: 0,
        afternoon: 0,
        evening: 0,
        night: 0
    };

    // File type tracking
    const fileTypeMap = new Map<string, number>();

    // Commit size tracking
    const sizeStats: CommitSizeStats = {
        small: 0,
        medium: 0,
        large: 0,
        massive: 0
    };

    let totalLinesAdded = 0;
    let totalLinesDeleted = 0;
    let totalFilesChanged = 0;

    // Process each commit
    for (const item of commits) {
        const commit = item.commit;
        const repo = item.repository;

        // Messages
        if (commit?.message) {
            messages.push(commit.message.split('\n')[0]); // First line only
        }

        // Repos
        if (repo?.full_name) {
            repoSet.add(repo.full_name);
            repoCommitMap.set(repo.full_name, (repoCommitMap.get(repo.full_name) || 0) + 1);
        }

        // Time analysis
        if (commit?.committer?.date) {
            const commitDate = new Date(commit.committer.date);
            const hour = commitDate.getHours();

            if (hour >= 6 && hour < 12) timeStats.morning++;
            else if (hour >= 12 && hour < 18) timeStats.afternoon++;
            else if (hour >= 18 && hour < 24) timeStats.evening++;
            else timeStats.night++;
        }

        // File analysis (from commit stats if available)
        if (item.files) {
            totalFilesChanged += item.files.length;

            for (const file of item.files) {
                // Extract file extension
                const ext = file.filename.split('.').pop() || 'unknown';
                fileTypeMap.set(ext, (fileTypeMap.get(ext) || 0) + 1);

                // Track lines
                if (file.additions) totalLinesAdded += file.additions;
                if (file.deletions) totalLinesDeleted += file.deletions;
            }
        }

        // Commit size (based on changes)
        if (item.stats) {
            const totalChanges = (item.stats.additions || 0) + (item.stats.deletions || 0);

            if (totalChanges <= 10) sizeStats.small++;
            else if (totalChanges <= 50) sizeStats.medium++;
            else if (totalChanges <= 200) sizeStats.large++;
            else sizeStats.massive++;
        }
    }

    // Calculate grind score
    let grindScore: GrindScore = "Rest Day 💤";
    if (commitCount > 0 && commitCount <= 3) grindScore = "Steady Shipping ⚓";
    else if (commitCount > 3 && commitCount <= 10) grindScore = "Flow State 🌊";
    else if (commitCount > 10) grindScore = "God Mode 🔥";

    // Repo stats
    const repoStats: RepoStat[] = Array.from(repoCommitMap.entries())
        .map(([name, commits]) => ({ name, commits }))
        .sort((a, b) => b.commits - a.commits)
        .slice(0, 5);

    // File type stats
    const fileTypes: FileTypeStat[] = Array.from(fileTypeMap.entries())
        .map(([extension, count]) => ({ extension, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

    // Language stats (fetch from repos)
    const languageStats = await fetchLanguageStats(Array.from(repoSet), rawData.profile.login);

    // Calculate estimated time spent - FIXED LOGIC
    const { totalHours, activeTime } = calculateTimeSpent(commits);

    // Dynamic AI Summary (Server-side call)
    let summary: string | undefined = undefined;
    try {
        const port = process.env.PORT || 3000;
        const baseUrl = process.env.VERCEL_URL
            ? `https://${process.env.VERCEL_URL}`
            : `http://localhost:${port}`;

        const summaryRes = await fetch(`${baseUrl}/api/summarize-daily-work`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                commits: messages,
                username: profile.login,
                repoNames: Array.from(repoSet)
            }),
            cache: 'no-store'
        });

        if (summaryRes.ok) {
            const summaryData = await summaryRes.json();
            summary = summaryData.summary;
        }
    } catch (e) {
        console.error("Failed to fetch Summary:", e);
    }

    return {
        // Pack 1 data
        commitCount,
        repoNames: Array.from(repoSet),
        topMessages: messages.slice(0, 7),
        grindScore,
        avatarUrl: profile.avatar_url || "",

        // Pack 2 data
        commitsByTime: timeStats,
        languageStats,
        repoStats,
        fileTypes,
        commitSizes: sizeStats,
        linesAdded: totalLinesAdded,
        linesDeleted: totalLinesDeleted,
        filesChanged: totalFilesChanged,
        estimatedTimeSpent: totalHours,
        activeHours: activeTime,
        summary,
        currentStreak: calculateCurrentStreak(commits)
    };
}

function calculateCurrentStreak(commits: any[]): number {
    if (!commits || commits.length === 0) return 0;

    // Get unique dates YYYY-MM-DD
    const uniqueDates = new Set<string>();
    commits.forEach(c => {
        if (c.commit?.committer?.date) {
            uniqueDates.add(new Date(c.commit.committer.date).toISOString().split('T')[0]);
        }
    });

    const sortedDates = Array.from(uniqueDates).sort().reverse(); // Newest first
    if (sortedDates.length === 0) return 0;

    let streak = 0;
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    // Check if streak is active (has commit today or yesterday)
    const lastCommitDate = sortedDates[0];
    if (lastCommitDate !== today && lastCommitDate !== yesterday) {
        return 0; // Streak broken
    }

    // Iterate backwards
    let currentDate = new Date(lastCommitDate);

    for (const dateStr of sortedDates) {
        // Compare with expected date
        const loopDateStr = currentDate.toISOString().split('T')[0];

        if (dateStr === loopDateStr) {
            streak++;
            // Move expected date back by one day
            currentDate.setDate(currentDate.getDate() - 1);
        } else {
            // Gap found
            break;
        }
    }

    return streak;
}

function calculateTimeSpent(commits: any[]): { totalHours: number, activeTime: string } {
    if (!commits || commits.length === 0) return { totalHours: 0, activeTime: 'None' };

    // Sort commits by date
    const sortedDates = commits
        .map(c => new Date(c.commit.committer.date).getTime())
        .sort((a, b) => a - b);

    let totalMinutes = 0;
    const SESSION_THRESHOLD = 2 * 60 * 60 * 1000; // 2 hours in ms
    const BASE_COMMIT_TIME = 25; // 25 mins per isolated commit or session start

    if (sortedDates.length === 1) {
        totalMinutes = BASE_COMMIT_TIME;
    } else {
        // First commit starts a session
        totalMinutes = BASE_COMMIT_TIME;

        for (let i = 1; i < sortedDates.length; i++) {
            const diff = sortedDates[i] - sortedDates[i - 1];

            if (diff < SESSION_THRESHOLD) {
                // Same session: add exact difference
                // Convert ms to minutes
                totalMinutes += diff / (1000 * 60);
            } else {
                // New session: add base time
                totalMinutes += BASE_COMMIT_TIME;
            }
        }
    }

    // Determine active time of day
    // We already have timeStats in the main function, but let's do a quick check here
    // or just return a string based on the hour of the most commits
    const hours = commits.map(c => new Date(c.commit.committer.date).getHours());

    const morning = hours.filter(h => h >= 6 && h < 12).length;
    const afternoon = hours.filter(h => h >= 12 && h < 18).length;
    const evening = hours.filter(h => h >= 18 && h < 24).length;
    const night = hours.filter(h => h >= 0 && h < 6).length;

    let activeTime = 'Day';
    const max = Math.max(morning, afternoon, evening, night);
    if (max === morning) activeTime = 'Morning';
    else if (max === afternoon) activeTime = 'Afternoon';
    else if (max === evening) activeTime = 'Evening';
    else if (max === night) activeTime = 'Late Night';

    return {
        totalHours: Number((totalMinutes / 60).toFixed(1)),
        activeTime
    };
}

async function fetchLanguageStats(repos: string[], username: string): Promise<LanguageStat[]> {
    try {
        const languageMap = new Map<string, number>();

        // Fetch language data for each repo (limit to top 3 repos to avoid rate limits)
        const topRepos = repos.slice(0, 3);

        for (const repoFullName of topRepos) {
            try {
                const response = await fetch(`https://api.github.com/repos/${repoFullName}/languages`);
                if (response.ok) {
                    const languages = await response.json();

                    for (const [lang, bytes] of Object.entries(languages)) {
                        languageMap.set(lang, (languageMap.get(lang) || 0) + (bytes as number));
                    }
                }
            } catch (error) {
                console.error(`Error fetching languages for ${repoFullName}:`, error);
            }
        }

        // Calculate percentages
        const totalBytes = Array.from(languageMap.values()).reduce((sum, bytes) => sum + bytes, 0);

        const stats: LanguageStat[] = Array.from(languageMap.entries())
            .map(([name, bytes]) => ({
                name,
                bytes,
                percentage: totalBytes > 0 ? (bytes / totalBytes) * 100 : 0,
                color: languageColors[name] || '#8b949e'
            }))
            .sort((a, b) => b.percentage - a.percentage)
            .slice(0, 5);

        return stats;
    } catch (error) {
        console.error('Error fetching language stats:', error);
        return [];
    }
}
