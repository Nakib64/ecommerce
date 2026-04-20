import React from 'react';

const SIZE_CLASSES = {
  xs: 'w-4 h-4 border',
  sm: 'w-6 h-6 border-2',
  md: 'w-10 h-10 border-[3px]',
  lg: 'w-16 h-16 border-[4px]',
};

interface LoadingProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  minHeight?: string;
  hasText?: boolean;
}

const Loading = React.memo(({ 
  size = 'md', 
  minHeight = '400px',
  hasText = false 
}: LoadingProps) => {
  return (
    <div 
      className="flex flex-col items-center justify-center w-full"
      style={{ minHeight }}
    >
      <div className={`
        ${SIZE_CLASSES[size]}
        border-gray-100
        border-t-black
        rounded-full
        animate-spin
      `} />
      {hasText && (
        <div className="mt-6">
           <p className="text-[10px] font-black uppercase tracking-[0.4em] text-black/40 animate-pulse">
            Loading
           </p>
        </div>
      )}
    </div>
  );
});

Loading.displayName = 'Loading';

export default Loading;
