"use client";
import React, { useState, useMemo } from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import {
    format,
    startOfMonth,
    endOfMonth,
    eachDayOfInterval,
    isSameDay,
    isToday,
    subDays,
    addMonths,
    subMonths,
    isBefore,
    isAfter,
    startOfWeek,
    endOfWeek
} from 'date-fns';

interface DatePickerProps {
    selectedDate: Date;
    onDateChange: (date: Date) => void;
    oldestAvailableDate: Date | null; // 👈 We receive the limit here
}

export const DatePicker: React.FC<DatePickerProps> = ({ selectedDate, onDateChange, oldestAvailableDate }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [currentMonth, setCurrentMonth] = useState(selectedDate);

    // 🧠 SMART LIMITS: Default to 90 days, but shrink if API data is shorter
    const { minDate, maxDate } = useMemo(() => {
        const today = new Date();
        const defaultMin = subDays(today, 90);

        // If we have a limit from API, use it. Otherwise use default.
        const calculatedMin = oldestAvailableDate || defaultMin;

        return { minDate: calculatedMin, maxDate: today };
    }, [oldestAvailableDate]);

    const handleDateClick = (date: Date) => {
        // Block clicks on grayed out dates
        if (isBefore(date, minDate) || isAfter(date, maxDate)) return;
        onDateChange(date);
        setIsOpen(false);
    };

    const isDateDisabled = (date: Date) => {
        // Gray out dates outside the "Event Horizon"
        return isBefore(date, minDate) || isAfter(date, maxDate);
    };

    // Calendar Navigation Helpers
    const canGoPrevMonth = () => !isBefore(endOfMonth(subMonths(currentMonth, 1)), minDate);
    const canGoNextMonth = () => !isAfter(startOfMonth(addMonths(currentMonth, 1)), maxDate);

    // Generate Calendar Grid
    const calendarDays = useMemo(() => {
        return eachDayOfInterval({
            start: startOfWeek(startOfMonth(currentMonth)),
            end: endOfWeek(endOfMonth(currentMonth))
        });
    }, [currentMonth]);

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="group flex items-center gap-2 px-4 py-2 bg-white text-gray-900 border border-gray-200 dark:bg-neutral-900 dark:text-gray-100 dark:border-neutral-800 rounded-lg hover:border-accent-green/50 transition-all text-sm font-mono"
            >
                <Calendar className="w-4 h-4 text-accent-green" />
                <span>{isToday(selectedDate) ? "Today" : format(selectedDate, 'MMM d, yyyy')}</span>
            </button>

            {isOpen && (
                <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
                    <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 z-50 bg-white border-gray-100 dark:bg-[#0a0a0a] dark:border-neutral-800 dark:text-gray-100 backdrop-blur-xl border rounded-xl p-3 shadow-2xl min-w-[280px]">

                        {/* ⚠ WARNING BANNER for Short History */}
                        {oldestAvailableDate && (
                            <div className="mb-2 pb-2 border-b border-gray-100 dark:border-white/5 text-[10px] text-center text-orange-500 font-mono">
                                History available until: {format(oldestAvailableDate, 'MMM d')}
                            </div>
                        )}

                        <div className="flex items-center justify-between mb-3">
                            <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} disabled={!canGoPrevMonth()} className="p-1 hover:bg-gray-100 dark:hover:bg-neutral-800 rounded disabled:opacity-30"><ChevronLeft className="w-4 h-4" /></button>
                            <span className="text-sm font-mono">{format(currentMonth, 'MMMM yyyy')}</span>
                            <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} disabled={!canGoNextMonth()} className="p-1 hover:bg-gray-100 dark:hover:bg-neutral-800 rounded disabled:opacity-30"><ChevronRight className="w-4 h-4" /></button>
                        </div>

                        <div className="grid grid-cols-7 gap-1">
                            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
                                <div key={d} className="text-center text-xs font-mono text-gray-500 py-1">{d}</div>
                            ))}
                            {calendarDays.map((day, idx) => {
                                const disabled = isDateDisabled(day);
                                const selected = isSameDay(day, selectedDate);
                                return (
                                    <button
                                        key={idx}
                                        onClick={() => handleDateClick(day)}
                                        disabled={disabled}
                                        className={`h-8 w-8 text-sm font-mono rounded-md 
                                            ${disabled ? 'text-gray-300 dark:text-neutral-800 cursor-not-allowed' : 'hover:bg-gray-100 dark:hover:bg-neutral-800'} 
                                            ${selected ? 'bg-accent-green text-black font-bold' : ''}
                                            ${!selected && !disabled ? 'text-gray-700 dark:text-neutral-400' : ''}
                                        `}
                                    >
                                        {format(day, 'd')}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};