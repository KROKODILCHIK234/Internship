import React from 'react';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: React.ReactNode;
    hasError?: boolean;
}

export function Checkbox({ label, hasError, className = '', ...props }: CheckboxProps) {
    return (
        <label className={`flex items-start gap-4 cursor-pointer mt-1 ${className}`}>
            <div className="relative flex items-center justify-center shrink-0">
                <input
                    type="checkbox"
                    className={`appearance-none w-[22px] h-[22px] border rounded-[5px] bg-transparent transition-colors mt-[2px]
            ${hasError ? 'border-red-500 bg-red-500/10' : 'border-[#5B5E66] checked:border-[#FF9B33]'}
          `}
                    {...props}
                />
                {props.checked && !hasError && (
                    <svg className="absolute w-[18px] h-[18px] pointer-events-none mt-[2px] text-[#FF9B33]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                )}
            </div>
            <div className="select-none flex-1">
                {label}
            </div>
        </label>
    );
}
