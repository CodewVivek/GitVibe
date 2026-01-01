"use client";
import React from 'react';

interface CommitMessagesProps {
    messages: string[];
    username: string;
    date: Date;
}

export const CommitMessages: React.FC<CommitMessagesProps> = ({ messages, username, date }) => {
    const displayMessages = messages.slice(0, 6);

    return (
        <div className="w-full h-full bg-gradient-to-br from-gray-900 via-green-900/20 to-gray-900 rounded-2xl p-8 border border-green-500/20 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent pointer-events-none" />

            <div className="relative z-10">
                {/* Header */}
                <div className="mb-6">
                    <h3 className="text-2xl font-bold text-white mb-1">WHAT YOU SHIPPED</h3>
                    <p className="text-green-300 text-sm font-mono">{messages.length} meaningful updates</p>
                </div>

                {/* Messages */}
                <div className="space-y-3 mb-6">
                    {displayMessages.map((msg, index) => (
                        <div
                            key={index}
                            className="flex items-start gap-3 p-3 bg-white/5 rounded-lg border border-white/10 hover:border-green-500/30 transition-colors"
                        >
                            <span className="text-green-400 text-lg flex-shrink-0">💬</span>
                            <p className="text-white/90 text-sm font-mono line-clamp-2 leading-relaxed">
                                {msg}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Footer */}
                <div className="pt-4 border-t border-white/10">
                    <div className="flex items-center justify-between">
                        <span className="text-green-300 font-mono text-sm">Productivity:</span>
                        <span className="text-green-400 font-bold text-lg">
                            {messages.length >= 10 ? 'HIGH 🚀' : messages.length >= 5 ? 'GOOD ✅' : 'STEADY ⚓'}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};
