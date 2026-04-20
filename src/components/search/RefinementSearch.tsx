"use client";

import React, { useState, useRef, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';
import Loading from '@/components/Loading';
import { useDebounce } from '@/hooks/useDebounce';
import { getSearchSuggestions } from '@/lib/api';
import SearchSuggestions from '@/components/SearchSuggestions';

export default function RefinementSearch() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const urlQuery = searchParams.get('q') || '';
  
  const [searchInput, setSearchInput] = useState(urlQuery);
  const debouncedSearchInput = useDebounce(searchInput, 500);

  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isSuggestionsOpen, setIsSuggestionsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Sync URL when debounced input changes
  useEffect(() => {
    if (debouncedSearchInput !== urlQuery) {
      const params = new URLSearchParams(searchParams.toString());
      if (debouncedSearchInput) {
        params.set('q', debouncedSearchInput);
      } else {
        params.delete('q');
      }
      router.push(`/search?${params.toString()}`, { scroll: false });
    }
  }, [debouncedSearchInput, router, searchParams, urlQuery]);

  // Sync input when URL changes (external changes)
  useEffect(() => {
    setSearchInput(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (debouncedSearchInput.trim().length > 1) {
        setLoadingSuggestions(true);
        try {
          const results = await getSearchSuggestions(debouncedSearchInput);
          setSuggestions(results);
          setIsSuggestionsOpen(results.length > 0);
        } catch (error) {
          console.error("Search suggestions failed", error);
          setSuggestions([]);
        } finally {
          setLoadingSuggestions(false);
        }
      } else {
        setSuggestions([]);
        setIsSuggestionsOpen(false);
      }
    };

    fetchSuggestions();
  }, [debouncedSearchInput]);

  const handleSelectSuggestion = (suggestion: string) => {
    if (!suggestion.trim()) return;
    setSearchInput(suggestion);
    setIsSuggestionsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node) && 
          inputRef.current && !inputRef.current.contains(event.target as Node)) {
        setIsSuggestionsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      setActiveIndex(prev => Math.min(prev + 1, suggestions.length - 1));
    } else if (e.key === 'ArrowUp') {
      setActiveIndex(prev => Math.max(prev - 1, -1));
    } else if (e.key === 'Enter') {
      if (activeIndex >= 0) {
        handleSelectSuggestion(suggestions[activeIndex]);
      } else {
        handleSelectSuggestion(searchInput);
      }
    } else if (e.key === 'Escape') {
      setIsSuggestionsOpen(false);
    }
  };

  return (
    <div className="relative group w-full z-20">
      <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-black transition-colors" size={22} strokeWidth={1.5} />
      <input 
        ref={inputRef}
        type="text"
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        onKeyDown={handleKeyDown}
        onFocus={() => searchInput.length > 1 && suggestions.length > 0 && setIsSuggestionsOpen(true)}
        placeholder="Search products..."
        className="w-full pl-16 pr-16 py-5 bg-white border border-gray-200 rounded-[2px] outline-none hover:border-gray-300 focus:border-black transition-all shadow-sm focus:shadow-md font-avenir font-medium text-base tracking-wide placeholder:text-gray-400 placeholder:font-normal"
      />
      {searchInput && (
        <button 
          onClick={() => setSearchInput('')}
          className="absolute right-6 top-1/2 -translate-y-1/2 p-1.5 hover:bg-gray-100 rounded-[2px] transition-colors text-gray-400 hover:text-black"
        >
          {loadingSuggestions ? <Loading size="xs" minHeight="0" /> : <X size={18} strokeWidth={1.5} />}
        </button>
      )}

      {isSuggestionsOpen && (
        <SearchSuggestions
          ref={dropdownRef}
          suggestions={suggestions}
          activeIndex={activeIndex}
          onSelect={handleSelectSuggestion}
          onMouseEnter={setActiveIndex}
          query={searchInput}
        />
      )}
    </div>
  );
}
