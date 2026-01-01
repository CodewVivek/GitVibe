import { type GrindScore } from "@/types";

export interface CommitAnalysis {
    commitCount: number;
    repoNames: string[];
    topMessages: string[];
    grindScore: GrindScore;
    avatarUrl: string;
}

export async function fetchGithubData(username: string, date: Date): Promise<any> {
    try {
        // 🛠️ FIX 1: TIMEZONE PRECISION
        // Instead of just "YYYY-MM-DD", we generate the start/end timestamps for the USER'S specific day.

        // Create start of day (00:00:00) in User's Local Time
        const startOfDay = new Date(date);
        startOfDay.setHours(0, 0, 0, 0);

        // Create end of day (23:59:59) in User's Local Time
        const endOfDay = new Date(date);
        endOfDay.setHours(23, 59, 59, 999);

        // Convert to ISO string (which includes the UTC offset implicitly)
        const startStr = startOfDay.toISOString();
        const endStr = endOfDay.toISOString();

        // Query: Committer Date between Start and End ISO strings
        // This catches those "2 AM" commits that belong to YOUR today, not UTC's yesterday.
        const query = `author:${username} committer-date:${startStr}..${endStr}`;
        const encodedQuery = encodeURIComponent(query);

        const [profileRes, commitsRes] = await Promise.all([
            fetch(`https://api.github.com/users/${username}`),
            fetch(`https://api.github.com/search/commits?q=${encodedQuery}&sort=committer-date&per_page=100`, {
                headers: {
                    'Accept': 'application/vnd.github.cloak-preview+json'
                }
            })
        ]);

        if (!profileRes.ok) throw new Error("User not found");
        if (commitsRes.status === 403) throw new Error("API Rate Limit. Please wait a moment.");

        const profile = await profileRes.json();
        const commitsData = await commitsRes.json();

        return {
            profile,
            commits: commitsData.items || [],
            totalCount: commitsData.total_count
        };

    } catch (error) {
        console.error("Error fetching GitHub data:", error);
        throw error;
    }
}

export function analyzeCommits(rawData: any): CommitAnalysis {
    const { commits, profile } = rawData;

    const repoSet = new Set<string>();
    const messages: string[] = [];

    // 🛠️ FIX 2: FILTER MERGE COMMITS
    // We manually filter the list to remove "Merge pull request..." commits.
    // This aligns the count closer to what developers consider "real work".
    const validCommits = commits.filter((item: any) => {
        const msg = item.commit?.message || "";
        return !msg.startsWith("Merge pull request") && !msg.startsWith("Merge branch");
    });

    validCommits.forEach((item: any) => {
        // 1. Extract Repo Name
        if (item.repository) {
            repoSet.add(item.repository.name);
        }

        // 2. Extract Commit Message (First line only)
        if (item.commit && item.commit.message) {
            const cleanTitle = item.commit.message.split('\n')[0];
            messages.push(cleanTitle);
        }
    });

    // Recalculate count based on VALID commits only
    const validCount = validCommits.length;

    // Calculate Grind Score
    let grindScore: GrindScore = "Rest Day 💤";
    if (validCount > 0 && validCount <= 3) grindScore = "Steady Shipping ⚓";
    else if (validCount > 3 && validCount <= 10) grindScore = "Flow State 🌊";
    else if (validCount > 10) grindScore = "God Mode 🔥";

    return {
        commitCount: validCount, // Uses the filtered count (No +1 error)
        repoNames: Array.from(repoSet),
        topMessages: messages.slice(0, 15),
        grindScore,
        avatarUrl: profile.avatar_url || ""
    };
}

export interface TopRepo {
    name: string;
    fullName: string;
    description: string | null;
    stars: number;
    forks: number;
    language: string | null;
    url: string;
    updatedAt: string;
}

export async function fetchTopRepos(username: string, limit: number = 6): Promise<TopRepo[]> {
    try {
        const response = await fetch(
            `https://api.github.com/users/${username}/repos?sort=stars&per_page=${limit}&type=owner`,
            {
                headers: {
                    'Accept': 'application/vnd.github.v3+json',
                },
            }
        );

        if (!response.ok) {
            throw new Error(`Failed to fetch repos: ${response.statusText}`);
        }

        const repos = await response.json();

        return repos.map((repo: any) => ({
            name: repo.name,
            fullName: repo.full_name,
            description: repo.description,
            stars: repo.stargazers_count,
            forks: repo.forks_count,
            language: repo.language,
            url: repo.html_url,
            updatedAt: repo.updated_at,
        }));
    } catch (error: any) {
        console.error('Error fetching top repos:', error);
        throw new Error(error.message || 'Failed to fetch repositories');
    }
}