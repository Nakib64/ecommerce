"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import Loading from './Loading';
import { useRouter } from 'next/navigation';
import { getSearchSuggestions } from '@/lib/api';
import { useDebounce } from '@/hooks/useDebounce';
import SearchSuggestions from './SearchSuggestions';

interface SearchBarProps {
  onClose?: () => void;
  isMobile?: boolean;
}

export default function SearchBar({ onClose, isMobile }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const debouncedQuery = useDebounce(query, 400);

  // Suggestions Fetch logic
  useEffect(() => {
    const fetchSuggestions = async () => {
      if (debouncedQuery.trim().length > 1) {
        setLoading(true);
        try {
          const results = await getSearchSuggestions(debouncedQuery);
          setSuggestions(results);
          setIsOpen(results.length > 0);
        } catch (error) {
          console.error("Search suggestions failed", error);
          setSuggestions([]);
        } finally {
          setLoading(false);
        }
      } else {
        setSuggestions([]);
        setIsOpen(false);
      }
    };

    fetchSuggestions();
  }, [debouncedQuery]);

  const handleSearch = (searchQuery: string) => {
    if (!searchQuery.trim()) return;
    router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    setIsOpen(false);
    if (onClose) onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      setActiveIndex(prev => Math.min(prev + 1, suggestions.length - 1));
    } else if (e.key === 'ArrowUp') {
      setActiveIndex(prev => Math.max(prev - 1, -1));
    } else if (e.key === 'Enter') {
      if (activeIndex >= 0) {
        handleSearch(suggestions[activeIndex]);
      } else {
        handleSearch(query);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node) && 
          inputRef.current && !inputRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative w-full">
      <div className="relative group">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => query.length > 1 && suggestions.length > 0 && setIsOpen(true)}
          placeholder="What are you looking for?"
          className={`w-full bg-white border border-gray-200 rounded-full pl-12 pr-[100px] py-3.5 text-sm font-medium focus:ring-2 focus:ring-black/10 focus:border-black transition-all outline-none placeholder:text-gray-500 shadow-sm ${
            loading ? 'pr-[120px]' : ''
          }`}
        />
        <Search 
          size={18} 
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-black transition-colors" 
          strokeWidth={1.5}
        />
        <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-2">
          {query && (
            <button
              onClick={() => { setQuery(''); setSuggestions([]); }}
              className="text-gray-400 hover:text-black transition-colors p-2"
            >
              {loading ? <Loading size="xs" minHeight="0" /> : <X size={18} />}
            </button>
          )}
          <button
            onClick={() => handleSearch(query)}
            className="group/btn relative bg-black text-white px-6 py-2.5 rounded-full overflow-hidden transition-all duration-300 hover:pr-10 hover:bg-gray-900 active:scale-95 shadow-[0_4px_12px_rgba(0,0,0,0.1)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.2)]"
          >
            <span className="relative z-10 text-[10px] font-black uppercase tracking-[0.25em] flex items-center justify-center">
              Search
            </span>
            <ArrowRight 
              size={14} 
              className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all duration-300 ease-out" 
            />
          </button>
        </div>
      </div>

      {/* Suggestions Dropdown */}
      {isOpen && (
        <SearchSuggestions 
          ref={dropdownRef}
          suggestions={suggestions}
          activeIndex={activeIndex}
          onSelect={handleSearch}
          onMouseEnter={setActiveIndex}
          query={query}
        />
      )}
    </div>
  );
}
