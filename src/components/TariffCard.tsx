import React from 'react';

interface TariffCardProps {
    id: string;
    period: string;
    price: number;
    full_price: number;
    is_best: boolean;
    text: string;
    discount: number;
    isSelected: boolean;
    isTimerExpired: boolean;
    onClick: () => void;
}

export function TariffCard({
    period,
    price,
    full_price,
    is_best,
    text,
    discount,
    isSelected,
    isTimerExpired,
    onClick,
}: TariffCardProps) {
    return (
        <div
            onClick={onClick}
            className={`relative rounded-[24px] md:rounded-[30px] cursor-pointer transition-all duration-500 border-2 flex overflow-hidden
        ${isSelected ? 'border-[#FF9B33] bg-[#2D2F33]' : 'border-[#42454A] bg-[#2D2F33] hover:border-gray-500'}
        ${is_best ? 'col-span-full' : 'col-span-1'}
        flex-row items-center justify-between p-4 md:p-6
        ${is_best ? 'md:flex-row md:items-start md:p-8' : 'md:flex-col md:items-center md:text-center md:min-h-[220px]'}
      `}
        >
            {/* Discount Badge - Animate out when expired */}
            <div className={`absolute bg-[#FD4D35] text-white text-[11px] md:text-[13px] font-bold px-3 py-1 z-10 transition-all duration-700
        /* Mobile: Top Right */
        top-0 right-0 rounded-bl-2xl rounded-tr-[22px]
        /* Desktop: Top Left */
        md:top-[-1px] md:left-[-1px] md:right-auto md:rounded-br-2xl md:rounded-tl-[28px] md:rounded-tr-none
        ${isTimerExpired ? 'opacity-0 scale-95 -translate-y-2 pointer-events-none' : 'opacity-100 scale-100 translate-y-0'}
      `}>
                -{discount}%
            </div>

            {/* Hit Badge - Only for best */}
            {is_best && (
                <div className="absolute top-3 right-5 md:top-4 md:right-6 text-[#FF9B33] text-[10px] md:text-sm font-semibold uppercase tracking-wider">
                    хит!
                </div>
            )}

            {/* Left/Top Content: Period and Price */}
            <div className={`flex flex-col items-start ${!is_best ? 'md:items-center w-full md:w-auto' : 'md:items-start w-1/2 md:w-auto'}`}>
                <h3 className={`text-white font-medium mb-1 ${is_best ? 'text-[18px] md:text-[22px]' : 'text-[16px] md:text-[18px]'}`}>
                    {period}
                </h3>

                <div className="flex flex-col items-start md:items-center lg:items-start">
                    <div className={`font-bold leading-none tracking-tight flex items-baseline gap-1 transition-all duration-700
            ${is_best ? 'text-[#FF9B33]' : 'text-white'}
            ${is_best ? 'text-[28px] md:text-[40px]' : 'text-[24px] md:text-[38px]'}
          `}>
                        {price.toLocaleString('ru-RU')} <span className={is_best ? 'text-[20px] md:text-[30px]' : 'text-[18px] md:text-[26px]'}>₽</span>
                    </div>

                    {/* Animated Full Price disappearance */}
                    <div className={`text-gray-500 text-[12px] md:text-[15px] line-through decoration-1 mt-1 transition-all duration-700
            ${isTimerExpired ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100 h-auto'}
          `}>
                        {full_price.toLocaleString('ru-RU')} ₽
                    </div>
                </div>
            </div>

            {/* Right/Bottom Content: Description */}
            <div className={`text-gray-300 leading-[1.3] flex items-center md:items-start transition-all duration-500
        ${is_best ? 'text-[12px] md:text-[14px] w-1/2 md:w-[250px] md:ml-8 text-left' : 'text-[11px] md:text-[13px] w-1/2 md:w-full md:mt-auto text-left md:text-center'}
      `}>
                {text}
            </div>
        </div>
    );
}
