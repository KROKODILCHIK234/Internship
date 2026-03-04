import React from 'react';

interface HeaderTimerProps {
    timeLeft: number;
}

export function HeaderTimer({ timeLeft }: HeaderTimerProps) {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    const isCritical = timeLeft < 30;
    const isExpired = timeLeft === 0;

    return (
        <div className={`w-full py-2 flex flex-col items-center justify-center transition-colors duration-500
      ${isExpired ? 'bg-black/80' : isCritical ? 'bg-red-900/40' : 'bg-[#15462D]'}
    `}>
            <div className="flex items-center gap-2 md:gap-4 text-white font-medium text-[14px] md:text-[16px] px-4 text-center">
                <span>Успейте открыть пробную неделю</span>
                <div className={`flex items-center gap-1 font-bold text-[18px] md:text-[24px] transition-all
          ${isCritical ? 'text-red-500 animate-pulse' : 'text-[#FF9B33]'}
        `}>
                    <span>+</span>
                    <span>{String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}</span>
                    <span>+</span>
                </div>
            </div>
        </div>
    );
}
