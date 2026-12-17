"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { forwardRef, HTMLAttributes, KeyboardEvent } from "react";
import { clsx } from "clsx";
import { Search, X, Loader2, ChevronDown } from "lucide-react";
import { GlassButton } from "./GlassButton";

interface SearchResult {
  id: string;
  type: "word" | "verse" | "surah" | "lesson" | "rhetoric";
  title: string;
  subtitle?: string;
  description?: string;
  href: string;
  metadata?: Record<string, string>;
}

interface SearchBoxProps extends HTMLAttributes<HTMLDivElement> {
  placeholder?: string;
  onSearch?: (query: string) => void;
  onResultClick?: (result: SearchResult) => void;
  onRecentClick?: (recent: string) => void;
  onClearRecent?: () => void;
  suggestions?: SearchResult[];
  recentSearches?: string[];
  loading?: boolean;
  autoFocus?: boolean;
  showRecent?: boolean;
  maxSuggestions?: number;
}

export const SearchBox = forwardRef<HTMLDivElement, SearchBoxProps>(
  ({
    className,
    placeholder = "ابحث في المعجم...",
    onSearch,
    onResultClick,
    onRecentClick,
    onClearRecent,
    suggestions = [],
    recentSearches = [],
    loading = false,
    autoFocus = false,
    showRecent = true,
    maxSuggestions = 8,
    children,
    ...props
  }, forwardedRef) => {
    const [query, setQuery] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const [focusedIndex, setFocusedIndex] = useState(-1);
    const inputRef = useRef<HTMLInputElement>(null);
    const resultsRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    const filteredSuggestions = suggestions
      .filter((s) => s.title.toLowerCase().includes(query.toLowerCase()))
      .slice(0, maxSuggestions);

    const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setQuery(value);
      setIsOpen(value.length > 0 || showRecent);
      setFocusedIndex(-1);
      onSearch?.(value);
    }, [onSearch, showRecent]);

    const handleFocus = useCallback(() => {
      if (query.length > 0 || (showRecent && recentSearches.length > 0)) {
        setIsOpen(true);
      }
    }, [query, showRecent, recentSearches.length]);

    const handleBlur = useCallback(() => {
      setTimeout(() => setIsOpen(false), 200);
    }, []);

    const handleKeyDown = useCallback((e: KeyboardEvent<HTMLInputElement>) => {
      const totalItems = filteredSuggestions.length + (showRecent && query === "" ? recentSearches.length : 0);
      
      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setFocusedIndex((prev) => (prev < totalItems - 1 ? prev + 1 : 0));
          break;
        case "ArrowUp":
          e.preventDefault();
          setFocusedIndex((prev) => (prev > 0 ? prev - 1 : totalItems - 1));
          break;
        case "Enter":
          e.preventDefault();
          if (focusedIndex >= 0) {
            const items = query === "" && showRecent 
              ? recentSearches.map((s, i) => ({ type: "recent" as const, query: s, index: i }))
              : filteredSuggestions.map((s, i) => ({ type: "suggestion" as const, suggestion: s, index: i }));
            
            const selected = items[focusedIndex];
            if (selected) {
              if (selected.type === "recent") {
                setQuery(selected.query);
                onSearch?.(selected.query);
              } else {
                onResultClick?.(selected.suggestion);
                setQuery("");
                setIsOpen(false);
              }
            }
          } else if (query.trim()) {
            onSearch?.(query);
          }
          break;
        case "Escape":
          setIsOpen(false);
          inputRef.current?.blur();
          break;
      }
    }, [query, filteredSuggestions, recentSearches, showRecent, focusedIndex, onSearch, onResultClick]);

    const handleClear = useCallback(() => {
      setQuery("");
      setFocusedIndex(-1);
      inputRef.current?.focus();
      onSearch?.("");
    }, [onSearch]);

    const handleRecentClick = useCallback((recentQuery: string) => {
      setQuery(recentQuery);
      onSearch?.(recentQuery);
      setIsOpen(false);
    }, [onSearch]);

    const handleClearRecent = useCallback(() => {
      onClearRecent?.();
    }, [onClearRecent]);

    const handleSuggestionClick = useCallback((suggestion: SearchResult) => {
      onResultClick?.(suggestion);
      setQuery("");
      setIsOpen(false);
    }, [onResultClick]);

    useEffect(() => {
      if (autoFocus) {
        inputRef.current?.focus();
      }
    }, [autoFocus]);

    useEffect(() => {
      const handleClickOutside = (e: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
          setIsOpen(false);
        }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Combine forwardedRef and containerRef
    const setRef = useCallback((node: HTMLDivElement | null) => {
      containerRef.current = node;
      if (typeof forwardedRef === "function") {
        forwardedRef(node);
      } else if (forwardedRef && typeof forwardedRef === "object") {
        forwardedRef.current = node;
      }
    }, [forwardedRef]);

    return (
      <div ref={setRef} className={clsx("search-box w-full", className)} {...props}>
        <div className="relative">
          <Search className="search-box-icon h-5 w-5" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={handleInputChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="search-box-input"
            autoComplete="off"
            aria-autocomplete="list"
            aria-controls="search-results"
            aria-expanded={isOpen}
            disabled={loading}
          />
          {query && (
            <button
              onClick={handleClear}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-main transition-colors"
              aria-label="مسح البحث"
            >
              <X className="h-5 w-5" />
            </button>
          )}
          {loading && (
            <Loader2 className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary animate-spin" aria-hidden="true" />
          )}
        </div>

        {(isOpen && (filteredSuggestions.length > 0 || (showRecent && query === "" && recentSearches.length > 0))) && (
          <div
            ref={resultsRef}
            id="search-results"
            className="search-box-results"
            role="listbox"
            aria-label="نتائج البحث"
          >
            {query === "" && showRecent && recentSearches.length > 0 && (
              <div className="p-3 border-b border-border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-text-main">عمليات البحث الأخيرة</span>
                  {recentSearches.length > 0 && (
                    <button
                      onClick={handleClearRecent}
                      className="text-xs text-text-muted hover:text-primary"
                    >
                      مسح الكل
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.slice(0, 5).map((recent, index) => (
                    <button
                      key={recent}
                      onClick={() => handleRecentClick(recent)}
                      className="px-3 py-1.5 text-sm rounded-lg bg-bg-surface hover:bg-border transition-colors"
                      role="option"
                      aria-selected={focusedIndex === index}
                    >
                      <span className="flex items-center gap-1.5">
                        <ChevronDown className="h-3.5 w-3.5 text-text-muted" />
                        <span className="arabic-text">{recent}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {filteredSuggestions.length > 0 && (
              <div className="max-h-96 overflow-y-auto">
                {filteredSuggestions.map((suggestion, index) => (
                  <button
                    key={suggestion.id}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className={clsx(
                      "w-full p-3 text-right hover:bg-glass-bg-hover transition-colors flex items-start gap-3",
                      "focus-visible:outline-none focus-visible:bg-glass-bg-hover",
                      focusedIndex === index && "bg-glass-bg-hover"
                    )}
                    role="option"
                    aria-selected={focusedIndex === index}
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-bg-surface flex items-center justify-center">
                      {suggestion.type === "word" && <Search className="h-5 w-5 text-primary" />}
                      {suggestion.type === "verse" && (
                        <svg className="h-5 w-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                      )}
                      {suggestion.type === "surah" && (
                        <svg className="h-5 w-5 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253v-13Z" />
                        </svg>
                      )}
                      {suggestion.type === "lesson" && (
                        <svg className="h-5 w-5 text-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                        </svg>
                      )}
                      {suggestion.type === "rhetoric" && (
                        <svg className="h-5 w-5 text-destructive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-text-main truncate arabic-text">{suggestion.title}</p>
                      {suggestion.subtitle && (
                        <p className="text-sm text-text-muted truncate arabic-text">{suggestion.subtitle}</p>
                      )}
                      {suggestion.description && (
                        <p className="text-xs text-text-muted line-clamp-2 arabic-text mt-1">{suggestion.description}</p>
                      )}
                      {suggestion.metadata && (
                        <div className="flex flex-wrap gap-2 mt-1.5">
                          {Object.entries(suggestion.metadata).map(([key, value]) => (
                            <span key={key} className="px-2 py-0.5 text-xs rounded-full bg-bg-surface text-text-muted">
                              {key}: {value}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            )}

            {filteredSuggestions.length === 0 && query.length > 0 && (
              <div className="p-6 text-center text-text-muted">
                <Search className="h-10 w-10 mx-auto mb-3 opacity-30" />
                <p className="arabic-text">لا توجد نتائج لـ "{query}"</p>
                <p className="text-sm mt-1">جرب كلمات أخرى أو تحقق من الإملاء</p>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }
);

SearchBox.displayName = "SearchBox";