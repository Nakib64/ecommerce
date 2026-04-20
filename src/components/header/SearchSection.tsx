"use client";

import React from 'react';
import SearchBar from '../SearchBar';

const SearchSection = React.memo(({ isVisible }: { isVisible: boolean }) => {
  return (
    <div
      className={`absolute top-[85px] left-0 w-full bg-gray-50/95 backdrop-blur-sm border-b border-gray-200 py-4 px-4 md:px-8 xl:px-[4vw] transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] z-40 shadow-sm ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
        }`}
    >
      <div className="max-w-[720px] mx-auto">
        <SearchBar />
      </div>
    </div>
  );
});

SearchSection.displayName = 'SearchSection';

export default SearchSection;
