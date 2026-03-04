import React from 'react';

interface BuyButtonProps {
  onClick: () => void;
  errorState?: boolean;
}

export function BuyButton({ onClick, errorState }: BuyButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`
        w-full py-5 rounded-[29px] text-[20px] font-bold transition-all duration-300 relative overflow-hidden
        ${errorState ? 'bg-red-600 text-white' : 'bg-[#FF9B33] text-[#1D1F23] hover:bg-[#FFB05C]'}
        /* Using standard Tailwind pulse or simple scale transition to avoid hydration mismatch */
        active:scale-95 animate-pulse
      `}
    >
      Купить
    </button>
  );
}
