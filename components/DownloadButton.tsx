"use client";
import React, { useState } from 'react';
import { toPng } from 'html-to-image';
import { Download, Loader2 } from 'lucide-react';

interface DownloadButtonProps {
    cardId: string;
    username: string;
    date: Date;
}

export const DownloadButton: React.FC<DownloadButtonProps> = ({ cardId, username, date }) => {
    const [isDownloading, setIsDownloading] = useState(false);

    const handleDownload = async () => {
        setIsDownloading(true);

        try {
            const cardElement = document.getElementById(cardId);
            if (!cardElement) {
                throw new Error('Card element not found');
            }

            // Generate PNG data URL using html-to-image
            // We use a filter to ensure we don't capture unwanted UI elements if needed,
            // though scoping by ID usually handles this.
            const dataUrl = await toPng(cardElement, {
                quality: 1.0,
                pixelRatio: 2, // Higher resolution
                cacheBust: true,
            });

            // Create link and download
            const link = document.createElement('a');
            const dateStr = date.toISOString().split('T')[0];
            link.download = `gitvibe-${username}-${dateStr}.png`;
            link.href = dataUrl;
            link.click();
        } catch (error) {
            console.error('Failed to download card:', error);
        } finally {
            setIsDownloading(false);
        }
    };

    return (
        <button
            onClick={handleDownload}
            disabled={isDownloading}
            className="flex items-center gap-2 px-4 py-2 bg-accent-green text-black rounded-lg font-mono text-sm hover:bg-accent-green/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
        >
            {isDownloading ? (
                <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Generating...</span>
                </>
            ) : (
                <>
                    <Download className="w-4 h-4" />
                    <span>Download PNG</span>
                </>
            )}
        </button>
    );
};
