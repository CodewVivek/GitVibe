import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

interface RequestBody {
    count: number;
    repos?: string[];
    messages?: string[];
    username: string;
}

export async function POST(request: NextRequest) {
    try {
        const body: RequestBody = await request.json();
        const { count, username, repos = [], messages = [] } = body;

        if (!process.env.OPENAI_API_KEY) {
            return NextResponse.json({ error: 'Server misconfigured - Key Missing' }, { status: 500 });
        }

        // 1. SMART MESSAGE PROCESSING
        // Filter out boring auto-generated messages to give the AI better context
        const uniqueMessages = [...new Set(messages)]
            .filter(msg => msg && !msg.startsWith('Merge') && !msg.includes('bump version'))
            .slice(0, 40) // limit to 40 to keep context tight
            .join('\n- ');

        // 2. DYNAMIC PERSONA
        // Change the "personality" based on the workload
        let vibeInstruction = "";
        if (count <= 3) {
            vibeInstruction = "The user had a slow but steady day. Tone: Honest, maybe a bit self-deprecating or focused on 'quality over quantity'.";
        } else if (count <= 10) {
            vibeInstruction = "The user was in flow. Tone: Confident, specific about what was built. Mention the tech.";
        } else {
            vibeInstruction = "The user went absolutely feral (God Mode). Tone: Manic energy, unstoppable, 10x engineer vibes.";
        }

        const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

        const systemPrompt = `
You are a ghostwriter for a cool Indie Hacker / Developer on Twitter (X).
Your goal is to write a single tweet about today's coding session.

CONTEXT: ${vibeInstruction}

CRITICAL RULES:
1. **NO CORPORATE SPEAK**: Do not use words like "synergy," "leveraging," "transformative," or "game-changer."
2. **BE SPECIFIC**: Look at the commit messages. If they mention "auth", talk about fixing login. If they mention "css", talk about centering divs.
3. **NO HASHTAG SPAM**: Use ONLY #buildinpublic. Do not use #coding #developer #hustle.
4. **HUMOR IS GOOD**: If the commits are mostly "fix bug", make a joke about squashing bugs.
5. **LENGTH**: Keep it under 200 characters. Short and punchy.
6. **STYLE**: Write in lowercase or sentence case. Don't sound like a robot.

EXAMPLES:
- Bad: "I successfully deployed the authentication module today to enhance velocity!"
- Good: "Spent 4 hours fighting with NextAuth but finally got the login redirect working. smooth sailing now. 🚢 #buildinpublic"
- Bad: "Today was a productive day of coding excellence."
- Good: "12 commits today. 11 were fixing the bug i created in the first one. balanced as all things should be. #buildinpublic"
`;

        const userMessage = `
User: @${username}
Total Commits: ${count}
Repositories Touched: ${repos.join(', ')}
Commit Logs (What they actually did):
- ${uniqueMessages || "General maintenance and refactoring"}
`;

        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini', // or gpt-3.5-turbo if you want to save cost
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: userMessage },
            ],
            temperature: 0.7, // Lower temp slightly to stop it from hallucinating weird slang
            max_tokens: 150,
        });

        const caption = completion.choices[0]?.message?.content?.trim() || 'Ship mode activated. 🚀';

        // Remove enclosing quotes if the AI adds them
        const cleanCaption = caption.replace(/^"|"$/g, '');

        return NextResponse.json({ caption: cleanCaption });

    } catch (error: any) {
        console.error('API Error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}