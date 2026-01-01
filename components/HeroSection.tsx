import React from 'react';
import { Search, Loader2 } from 'lucide-react';
import { DatePicker } from './DatePicker';

interface HeroSectionProps {
    username: string;
    setUsername: (username: string) => void;
    date: Date;
    setDate: (date: Date) => void;
    onGenerate: () => void;
    loading: boolean;
    oldestAvailableDate?: Date | null;
    disabled?: boolean;
    hideSearchBar?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
    username,
    setUsername,
    date,
    setDate,
    onGenerate,
    loading,
    oldestAvailableDate,
    disabled = false,
    hideSearchBar = false
}) => {
    return (
        <div className="flex flex-col items-center w-full max-w-xl text-center mb-8 px-4">
            {!hideSearchBar && (
                <div className="relative w-full group mb-6">
                    <div className="absolute inset-0 bg-gradient-to-r from-accent-green to-accent-blue rounded-xl blur-lg opacity-20 group-hover:opacity-30 transition-opacity" />
                    <div className="relative bg-white text-gray-900 border-gray-200 dark:bg-neutral-900 dark:text-gray-100 dark:border-white/10 border rounded-xl shadow-sm p-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 transition-all duration-200">
                        <div className="flex items-center flex-1 bg-transparent rounded-lg">
                            <div className="pl-3 text-gray-400 dark:text-neutral-500">
                                <Search className="w-4 h-4 sm:w-5 sm:h-5" />
                            </div>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Enter GitHub Username..."
                                disabled={disabled}
                                className="flex-1 bg-transparent border-none outline-none text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-neutral-600 font-mono p-2 text-sm sm:text-base focus:ring-0 disabled:opacity-50"
                                onKeyDown={(e) => e.key === 'Enter' && onGenerate()}
                            />
                        </div>
                        <button
                            onClick={onGenerate}
                            disabled={loading || !username || disabled}
                            className="bg-neutral-900 dark:bg-white/10 hover:bg-neutral-800 dark:hover:bg-white/20 text-white dark:text-white px-6 py-2.5 sm:py-2 rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 border border-neutral-700 dark:border-white/5 text-sm sm:text-base focus:ring-2 focus:ring-green-500/50"
                        >
                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Generate'}
                        </button>
                    </div>
                </div>
            )}

            <DatePicker
                selectedDate={date}
                onDateChange={setDate}
                oldestAvailableDate={oldestAvailableDate ?? null}
            />
        </div>
    );
};