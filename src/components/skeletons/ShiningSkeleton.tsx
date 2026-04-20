import React from 'react';

interface ShiningSkeletonProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * A highly polished, generic shining skeleton block.
 * Uses Tailwind's animate-pulse along with a background gradient
 * to simulate a premium loading state.
 */
export default function ShiningSkeleton({ className = '', style }: ShiningSkeletonProps) {
  return (
    <div 
      className={`relative overflow-hidden bg-gray-100 rounded-xl ${className}`}
      style={style}
    >
      <div 
        className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent"
        style={{ animationTimingFunction: 'cubic-bezier(0.4, 0.0, 0.2, 1)' }}
      />
    </div>
  );
}
