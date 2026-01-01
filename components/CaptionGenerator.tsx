import React, { useState, useEffect } from 'react';
import { CommitAnalysis } from '@/lib/githubUtils';
import { Copy, Check, Loader2 } from 'lucide-react';

interface CaptionGeneratorProps {
    data: CommitAnalysis;
    username: string;
}

export const CaptionGenerator: React.FC<CaptionGeneratorProps> = ({ data, username }) => {
    const [copied, setCopied] = useState(false);
    const [caption, setCaption] = useState<string>('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchCaption = async () => {
            setLoading(true);
            setError(null);

            try {
                const response = await fetch('/api/generate-caption', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        count: data.commitCount,
                        repos: data.repoNames,
                        messages: data.topMessages,
                        username,
                    }),
                });

                // 1. Read the JSON result FIRST (even if status is 400/500)
                const result = await response.json();

                // 2. If response is bad, throw the REAL error message from the server
                if (!response.ok) {
                    throw new Error(result.error || `Server Error: ${response.status}`);
                }

                // 3. Success
                setCaption(result.caption);
            } catch (err: any) {
                console.error('Full Error Details:', err);
                setError(err.message); // Now this will say "Server misconfigured" instead of just "Failed"
                // Fallback to template-based generation
                setCaption(generateFallbackCaption());
            } finally {
                setLoading(false);
            }
        };

        fetchCaption();
    }, [data, username]);

    // Fallback template-based generation
    const generateFallbackCaption = () => {
        if (data.commitCount === 0) {
            return `Taking a well-deserved break today. 💤 Recharge to code harder tomorrow. #restday #developer`;
        }

        const repoCount = data.repoNames.length;
        const repoText = repoCount === 1 ? 'one repo' : `${repoCount} repos`;
        const actionVerbs = ['Shipped', 'Pushed', 'Deployed', 'Crafted'];
        const verb = actionVerbs[Math.floor(Math.random() * actionVerbs.length)];

        let baseCaption = `${verb} ${data.commitCount} updates today across ${repoText}. 🚀`;

        if (data.topMessages.length > 0) {
            const mainMsg = data.topMessages[0];
            baseCaption += ` Mainly worked on: "${mainMsg}".`;
        }

        baseCaption += `\n\nConsistency is key. ${data.grindScore}\n\n#buildinpublic #coding #gitvibe`;
        return baseCaption;
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(caption);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (data.commitCount === 0 && data.grindScore === "Rest Day 💤") {
        return null;
    }

    return (
        <div className="w-full max-w-2xl mt-8">
            <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-6 relative">
                <h3 className="text-sm text-neutral-400 font-mono mb-3 uppercase tracking-wider flex items-center gap-2">
                    Social Caption
                    {loading && <Loader2 className="w-3 h-3 animate-spin" />}
                </h3>

                {loading ? (
                    <div className="text-neutral-500 font-mono text-sm">
                        Generating AI-powered caption...
                    </div>
                ) : error ? (
                    <div className="text-neutral-300 font-mono text-sm leading-relaxed whitespace-pre-wrap">
                        {caption}
                        <div className="text-xs text-yellow-500 mt-2">
                            ⚠ Using fallback caption (API error)
                        </div>
                    </div>
                ) : (
                    <p className="text-neutral-300 font-mono text-sm leading-relaxed whitespace-pre-wrap">
                        {caption}
                    </p>
                )}

                {!loading && caption && (
                    <button
                        onClick={handleCopy}
                        className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-md transition-colors text-neutral-400 hover:text-white"
                        title="Copy to clipboard"
                    >
                        {copied ? <Check className="w-4 h-4 text-accent-green" /> : <Copy className="w-4 h-4" />}
                    </button>
                )}
            </div>
        </div>
    );
};
