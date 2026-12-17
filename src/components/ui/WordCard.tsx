"use client";

import { forwardRef, useCallback } from "react";
import { clsx } from "clsx";
import { Bookmark, BookmarkCheck, ExternalLink } from "lucide-react";
import { GlassButton } from "./GlassButton";

interface WordMeaning {
  id: number;
  meaning: string;
  examples?: string[];
}

interface WordDerivation {
  word: string;
  meaning: string;
  type: string;
}

interface WordCardProps {
  word: string;
  transliteration?: string;
  root?: string;
  meanings: WordMeaning[];
  derivations?: WordDerivation[];
  synonyms?: string[];
  antonyms?: string[];
  rhetoric?: Array<{ type: string; description: string; verse: string }>;
  verses?: Array<{ surah: number; ayah: number; text: string }>;
  isBookmarked?: boolean;
  onBookmark?: (word: string) => void;
  onClick?: () => void;
  href?: string;
  compact?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export const WordCard = forwardRef<HTMLDivElement, WordCardProps>(
  ({
    className,
    word,
    transliteration,
    root,
    meanings,
    derivations,
    synonyms,
    antonyms,
    rhetoric,
    verses,
    isBookmarked = false,
    onBookmark,
    onClick,
    href,
    compact = false,
    children,
    ...props
  }, ref) => {
    const isLink = !!href;
    const Tag = isLink ? "a" : "div";

    // Use a callback ref that works with both div and a elements
    const setRef = useCallback((node: HTMLDivElement | HTMLAnchorElement | null) => {
      if (typeof ref === "function") {
        ref(node as HTMLDivElement);
      } else if (ref && typeof ref === "object") {
        ref.current = node as HTMLDivElement;
      }
    }, [ref]);

    return (
      <Tag
        ref={setRef}
        href={href}
        className={clsx(
          "glass-card relative overflow-hidden",
          compact && "p-4",
          !compact && "p-5 md:p-6",
          (onClick || isLink) && "cursor-pointer hover:glass-strong hover:-translate-y-1",
          className
        )}
        onClick={onClick}
        {...props}
      >
        {/* Bookmark Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onBookmark?.(word);
          }}
          className="absolute top-4 left-4 z-10 btn-icon glass text-text-muted hover:text-accent hover:glass-strong"
          aria-label={isBookmarked ? "إزالة من المفضلة" : "إضافة للمفضلة"}
          aria-pressed={isBookmarked}
        >
          {isBookmarked ? <BookmarkCheck className="h-5 w-5 text-accent" /> : <Bookmark className="h-5 w-5" />}
        </button>

        {/* Word Header */}
        <div className="mb-4">
          <div className="flex items-baseline gap-3 flex-wrap mb-2">
            <h3 className="text-xl md:text-2xl font-bold arabic-heading text-text-main">{word}</h3>
            {transliteration && (
              <span className="text-sm text-text-muted font-mono">{transliteration}</span>
            )}
          </div>
          
          {root && (
            <div className="flex items-center gap-2 text-sm text-text-muted">
              <span className="font-medium">الجذر:</span>
              <code className="font-mono bg-bg-surface px-2 py-0.5 rounded arabic-text">{root}</code>
            </div>
          )}
        </div>

        {/* Meanings */}
        {meanings && meanings.length > 0 && !compact && (
          <div className="mb-4 space-y-3">
            <h4 className="text-sm font-medium text-text-muted uppercase tracking-wider">المعاني</h4>
            <div className="space-y-2">
              {meanings.slice(0, compact ? 2 : 3).map((meaning, index) => (
                <div key={meaning.id} className="flex gap-3 p-3 bg-bg-surface/50 rounded-lg">
                  <span className="flex-shrink-0 w-6 text-center text-sm font-medium text-primary">{index + 1}</span>
                  <p className="flex-1 text-text-main arabic-text">{meaning.meaning}</p>
                </div>
              ))}
              {meanings.length > (compact ? 2 : 3) && (
                <button className="text-sm text-primary hover:text-accent font-medium">
                  +{meanings.length - (compact ? 2 : 3)} معاني أخرى
                </button>
              )}
            </div>
          </div>
        )}

        {/* Quick Stats Row */}
        {!compact && (
          <div className="flex flex-wrap gap-3 mb-4 pt-3 border-t border-border">
            {derivations && derivations.length > 0 && (
              <span className="flex items-center gap-1.5 text-sm text-text-muted">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
                {derivations.length} مشتق
              </span>
            )}
            {synonyms && synonyms.length > 0 && (
              <span className="flex items-center gap-1.5 text-sm text-text-muted">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 116 0 3 3 0 01-6 0zm6 3a2 2 0 114 0 2 2 0 01-4 0zM7 10a2 2 0 114 0 2 2 0 01-4 0z" />
                </svg>
                {synonyms.length} مترادف
              </span>
            )}
            {antonyms && antonyms.length > 0 && (
              <span className="flex items-center gap-1.5 text-sm text-text-muted">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                {antonyms.length} مضاد
              </span>
            )}
            {rhetoric && rhetoric.length > 0 && (
              <span className="flex items-center gap-1.5 text-sm text-text-muted">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                {rhetoric.length} بلاغي
              </span>
            )}
            {verses && verses.length > 0 && (
              <span className="flex items-center gap-1.5 text-sm text-text-muted">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                {verses.length} آية
              </span>
            )}
          </div>
        )}

        {/* Action Buttons */}
        {!compact && onClick && (
          <div className="mt-4 flex items-center gap-2">
            <GlassButton variant="primary" size="sm" fullWidth>
              عرض التفاصيل
              <ExternalLink className="h-4 w-4" />
            </GlassButton>
          </div>
        )}

        {children}
      </Tag>
    );
  }
);

WordCard.displayName = "WordCard";