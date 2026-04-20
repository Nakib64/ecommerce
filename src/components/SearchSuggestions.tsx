import React, { forwardRef } from 'react';
import { Search, ArrowRight } from 'lucide-react';

interface SearchSuggestionsProps {
  suggestions: string[];
  activeIndex: number;
  onSelect: (suggestion: string) => void;
  onMouseEnter: (index: number) => void;
  query: string;
}

const SearchSuggestions = forwardRef<HTMLDivElement, SearchSuggestionsProps>(({ 
  suggestions, 
  activeIndex, 
  onSelect, 
  onMouseEnter, 
  query 
}, ref) => {
  if (suggestions.length === 0) return null;

  return (
    <div 
      ref={ref}
      className="absolute top-full left-0 right-0 mt-3 bg-white border border-gray-100 shadow-2xl rounded-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200"
    >
      <div className="py-2">
        <div className="px-6 py-2 pb-1 border-b border-gray-50 mb-2">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Suggestions</span>
        </div>
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            type="button"
            onClick={() => onSelect(suggestion)}
            onMouseEnter={() => onMouseEnter(index)}
            className={`w-full text-left px-6 py-3 flex items-center justify-between transition-colors ${
              index === activeIndex ? 'bg-gray-50 text-black' : 'text-gray-600'
            }`}
          >
            <div className="flex items-center gap-4">
              <Search size={14} className="text-gray-300" />
              <span className="text-sm font-medium">{suggestion}</span>
            </div>
            <ArrowRight size={14} className={`transition-transform duration-300 ${index === activeIndex ? 'translate-x-1 opacity-100' : 'opacity-0'}`} />
          </button>
        ))}
        
        <button
          type="button"
          onClick={() => onSelect(query)}
          className="w-full text-left px-6 py-4 bg-gray-50/50 hover:bg-gray-50 border-t border-gray-50 flex items-center gap-3 mt-1 group"
        >
          <div className="bg-black text-white p-1 rounded-full group-hover:scale-110 transition-transform">
            <Search size={12} strokeWidth={2.5} />
          </div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-black">
            Search for "<span className="text-indigo-600">{query}</span>"
          </span>
        </button>
      </div>
    </div>
  );
});

SearchSuggestions.displayName = 'SearchSuggestions';

export default SearchSuggestions;
