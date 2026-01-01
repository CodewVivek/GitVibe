import React, { useMemo } from 'react';
import { EnhancedCommitData } from '@/types';
import { format } from 'date-fns';
import { motion } from 'framer-motion';

interface ReceiptCardProps {
    data: EnhancedCommitData;
    username: string;
    date: Date;
}

export const ReceiptCard: React.FC<ReceiptCardProps> = ({ data, username, date }) => {
    // Generate a consistent "Order ID" based on data
    const orderId = useMemo(() => {
        const hash = Math.abs(username.split('').reduce((a, b) => ((a << 5) - a) + b.charCodeAt(0), 0));
        return `ORD-${hash.toString().substring(0, 4)}-${format(date, 'MMdd')}`;
    }, [username, date]);

    // Calculate "Billable Items"
    const items = useMemo(() => {
        const list = [];

        // Repos
        data.repoStats.forEach(repo => {
            list.push({
                desc: repo.name.replace(`${username}/`, ''),
                qty: repo.commits,
                price: (repo.commits * 12) + Math.floor(Math.random() * 50) // Fake "price" based on conceptual value
            });
        });

        // Languages (as "Add-ons")
        const topLang = data.languageStats[0];
        if (topLang) {
            list.push({
                desc: `${topLang.name} Module`,
                qty: 1,
                price: Math.floor(topLang.percentage * 10)
            });
        }

        // Special Items
        if (data.linesAdded > 500) {
            list.push({ desc: "Heavy Lifting", qty: 1, price: 99.99 });
        } else if (data.commitCount > 10) {
            list.push({ desc: "Flow State", qty: 1, price: 50.00 });
        }

        // Bugs/Fixes (based on 'fix' in messages)
        const fixCount = data.topMessages.filter(m => m.toLowerCase().includes('fix')).length;
        if (fixCount > 0) {
            list.push({ desc: "Bug Extermination", qty: fixCount, price: 25.00 });
        }

        return list;
    }, [data, username]);

    const total = items.reduce((sum, item) => sum + (item.price * (item.price < 100 ? 1 : 1)), 0).toFixed(2);

    return (
        <div className="w-full h-full flex items-center justify-center p-4 bg-[#2a2a2a] overflow-hidden">
            {/* The Receipt Paper */}
            <motion.div
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className="relative w-[90%] max-w-[380px] h-full max-h-[95%] bg-[#fffcf5] text-[#2a2a2a] font-mono text-xs shadow-2xl overflow-y-auto"
                style={{
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06), 0 0 20px rgba(0,0,0,0.5)',
                    // Jagged edge effect at bottom implemented via clip-path or pseudo-element
                    // Using a simpler border-image approach or SVG mask is common, but basic CSS is easiest
                    filter: 'contrast(95%) brightness(98%) sepia(5%)'
                }}
            >
                {/* Jagged Top Edge (Optional, maybe just straight) */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-[repeating-linear-gradient(45deg,transparent,transparent_5px,#2a2a2a_5px,#2a2a2a_6px)] opacity-10"></div>

                <div className="p-6 pb-8 flex flex-col items-center">
                    {/* Header */}
                    <div className="text-center mb-6 w-full">
                        <div className="flex justify-center mb-2">
                            <div className="border-2 border-black p-1 rounded-sm">
                                <span className="font-bold text-lg tracking-tighter">GITVIBE</span>
                            </div>
                        </div>
                        <p className="font-bold tracking-widest text-sm">DEVELOPER INVOICE</p>
                        <p className="text-[10px] opacity-70">127.0.0.1 | EST. 2024</p>
                        <div className="w-full border-b border-dashed border-black/30 my-3"></div>
                        <div className="flex justify-between text-[10px] w-full px-1">
                            <span>DATE: {format(date, 'yyyy-MM-dd')}</span>
                            <span>TIME: {format(date, 'HH:mm')}</span>
                        </div>
                        <div className="flex justify-between text-[10px] w-full px-1 mt-1">
                            <span>USER: @{username}</span>
                            <span>ORD: {orderId}</span>
                        </div>
                    </div>

                    {/* Items Table */}
                    <div className="w-full mb-6">
                        <div className="flex justify-between text-[10px] font-bold border-b border-black mb-2 pb-1">
                            <span className="w-8">QTY</span>
                            <span className="flex-1">DESCRIPTION</span>
                            <span className="w-12 text-right">AMT</span>
                        </div>

                        <div className="space-y-2">
                            {items.map((item, idx) => (
                                <div key={idx} className="flex justify-between text-[11px] font-medium opacity-90">
                                    <span className="w-8 text-center">{item.qty}</span>
                                    <span className="flex-1 truncate pr-2">{item.desc}</span>
                                    <span className="w-12 text-right">{typeof item.price === 'number' ? item.price.toFixed(2) : item.price}</span>
                                </div>
                            ))}

                            {/* Filler Items */}
                            {items.length < 3 && (
                                <div className="flex justify-between text-[11px] font-medium opacity-90">
                                    <span className="w-8 text-center">1</span>
                                    <span className="flex-1">Caffeine Refill</span>
                                    <span className="w-12 text-right">4.50</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Totals */}
                    <div className="w-full text-right space-y-1 mb-6">
                        <div className="w-full border-b border-dashed border-black/30 mb-2"></div>

                        <div className="flex justify-between text-[10px]">
                            <span>SUBTOTAL</span>
                            <span>{total}</span>
                        </div>
                        <div className="flex justify-between text-[10px]">
                            <span>TAX (TECH DEBT)</span>
                            <span>0.00</span>
                        </div>

                        <div className="w-full border-b border-black mb-1 mt-1"></div>

                        <div className="flex justify-between text-base font-bold">
                            <span>TOTAL</span>
                            <span>${total}</span>
                        </div>
                    </div>

                    {/* Footer / QR Code */}
                    <div className="flex flex-col items-center w-full">
                        <div className="p-2 bg-white border border-black mb-2">
                            {/* QR Code generating via Public API */}
                            <img
                                src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=https://github.com/${username}&color=000000&bgcolor=ffffff`}
                                alt="GitHub Profile QR"
                                className="w-24 h-24 mix-blend-multiply"
                                style={{ imageRendering: 'pixelated' }}
                            />
                        </div>
                        <p className="text-[10px] font-bold tracking-widest mb-1">SCAN TO VERIFY</p>
                        <p className="text-[9px] opacity-60 text-center max-w-[200px]">
                            Thank you for shipping code today. Keep building.
                        </p>

                        {/* Barcode Lines (Decorative below) */}
                        <div className="w-full h-8 mt-4 flex items-end justify-center gap-[2px] opacity-80 overflow-hidden">
                            {Array.from({ length: 40 }).map((_, i) => (
                                <div
                                    key={i}
                                    className="bg-black"
                                    style={{
                                        width: Math.random() > 0.5 ? '2px' : '4px',
                                        height: '100%'
                                    }}
                                ></div>
                            ))}
                        </div>
                        <p className="text-[8px] tracking-[0.5em] mt-1 opacity-60">{orderId.replace(/-/g, '')}</p>
                    </div>
                </div>

                {/* Jagged Bottom Edge */}
                <div
                    className="absolute bottom-0 left-0 right-0 h-3 bg-[#2a2a2a]"
                    style={{
                        clipPath: 'polygon(0% 100%, 5% 0%, 10% 100%, 15% 0%, 20% 100%, 25% 0%, 30% 100%, 35% 0%, 40% 100%, 45% 0%, 50% 100%, 55% 0%, 60% 100%, 65% 0%, 70% 100%, 75% 0%, 80% 100%, 85% 0%, 90% 100%, 95% 0%, 100% 100%)'
                    }}
                ></div>
            </motion.div>
        </div>
    );
};
