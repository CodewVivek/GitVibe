import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

interface RequestBody {
    commits: string[]; // List of commit messages
    username: string;
    repoNames: string[];
}

export async function POST(request: NextRequest) {
    try {
        const body: RequestBody = await request.json();
        const { commits, username, repoNames } = body;

        if (!process.env.OPENAI_API_KEY) {
            console.warn('summarize-daily-work: No OpenAI Key found');
            return NextResponse.json({ summary: null });
        }

        // Limit context to avoid token limits / costs
        // Take top 30 unique messages
        const uniqueCommits = [...new Set(commits)].slice(0, 30);

        if (uniqueCommits.length === 0) {
            return NextResponse.json({ summary: null });
        }

        const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

        const systemPrompt = `
You are a senior tech lead writing a daily standup summary for a developer.
Your goal is to summarize their raw commit logs into a concise, engaging narrative.

RULES:
1. **Length**: 2-3 short sentences maximum.
2. **Tone**: Professional but casual (Indie Hacker style).
3. **Content**: Focus on the "What" and "Why". Group related commits (e.g. "Fixed UI bugs" instead of listing them).
4. **Context**: The user is @${username}. They worked on: ${repoNames.join(', ')}.
5. **Format**: Plain text. No markdown formatting (bold/italic) unless absolutely necessary for emphasis.
6. **No fluff**: Don't say "The user did...". Just say "Shipped X..." or "Refactored Y...". Start with verbs.

EXAMPLE INPUT:
- feat: add login
- fix: login button color
- chore: update deps
- feat: add logout

EXAMPLE OUTPUT:
Shipped a full authentication flow including login and logout functionalities. Also polished the UI buttons and kept dependencies up to date.
`;

        const userMessage = `
Here are my commits for today:
- ${uniqueCommits.join('\n- ')}
`;

        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini', // User requested specific model
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: userMessage },
            ],
            temperature: 0.7,
            max_tokens: 150,
        });

        const summary = completion.choices[0]?.message?.content?.trim();

        return NextResponse.json({ summary });

    } catch (error: any) {
        console.error('API Error (summarize-daily-work):', error);
        // Fail gracefully (return null summary so UI falls back to list)
        return NextResponse.json({ summary: null });
    }
}
