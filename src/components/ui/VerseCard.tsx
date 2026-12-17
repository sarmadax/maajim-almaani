"use client";

import { forwardRef } from "react";
import { clsx } from "clsx";
import { Bookmark, BookmarkCheck, Copy, Share2, Volume2 } from "lucide-react";
import { GlassButton } from "./GlassButton";

interface VerseCardProps {
  surah: number;
  surahName: string;
  ayah: number;
  text: string;
  translation?: string;
  tafsir?: string;
  isBookmarked?: boolean;
  onBookmark?: (surah: number, ayah: number) => void;
  onPlay?: (surah: number, ayah: number) => void;
  onCopy?: (text: string) => void;
  onShare?: (surah: number, ayah: number) => void;
  highlightedWords?: string[];
  compact?: boolean;
  showActions?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export const VerseCard = forwardRef<HTMLDivElement, VerseCardProps>(
  ({
    className,
    surah,
    surahName,
    ayah,
    text,
    translation,
    tafsir,
    isBookmarked = false,
    onBookmark,
    onPlay,
    onCopy,
    onShare,
    highlightedWords = [],
    compact = false,
    showActions = true,
    children,
    ...props
  }, ref) => {
    const formatAyahNumber = (n: number) => {
      // Arabic-Indic digits
      const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
      return n.toString().split("").map(d => arabicDigits[parseInt(d)]).join("");
    };

    const highlightText = (text: string, words: string[]) => {
      if (words.length === 0) return <span className="arabic-text quran-text">{text}</span>;
      
      const parts: React.ReactNode[] = [];
      let remaining = text;
      
      for (const word of words) {
        const index = remaining.indexOf(word);
        if (index === -1) continue;
        
        if (index > 0) {
          parts.push(<span key={`text-${index}`} className="arabic-text quran-text">{remaining.slice(0, index)}</span>);
        }
        parts.push(<mark key={`highlight-${word}`} className="bg-accent/20 text-text-main rounded px-0.5 arabic-text quran-text">{word}</mark>);
        remaining = remaining.slice(index + word.length);
      }
      
      if (remaining) {
        parts.push(<span key="text-remaining" className="arabic-text quran-text">{remaining}</span>);
      }
      
      return <span>{parts}</span>;
    };

    return (
      <div
        ref={ref}
        className={clsx(
          "glass-card relative overflow-hidden",
          compact && "p-4",
          !compact && "p-5 md:p-6",
          className
        )}
        {...props}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap mb-2">
              <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium arabic-text">
                {surahName}
              </span>
              <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-mono">
                {formatAyahNumber(ayah)}
              </span>
            </div>
            
            {compact && (
              <p className="text-sm text-text-muted arabic-text line-clamp-2">{text}</p>
            )}
          </div>

          {/* Bookmark */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onBookmark?.(surah, ayah);
            }}
            className="btn-icon glass text-text-muted hover:text-accent hover:glass-strong flex-shrink-0"
            aria-label={isBookmarked ? "إزالة من المفضلة" : "إضافة للمفضلة"}
            aria-pressed={isBookmarked}
          >
            {isBookmarked ? <BookmarkCheck className="h-5 w-5 text-accent" /> : <Bookmark className="h-5 w-5" />}
          </button>
        </div>

        {/* Verse Text */}
        {!compact && (
          <div className="mb-4">
            <div className="arabic-text quran-text leading-loose" dir="rtl">
              {highlightText(text, highlightedWords)}
            </div>
          </div>
        )}

        {/* Translation */}
        {translation && !compact && (
          <div className="mb-4 p-3 bg-bg-surface/50 rounded-lg border border-border">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-medium text-text-muted uppercase tracking-wider">الترجمة</span>
            </div>
            <p className="arabic-text text-text-main">{translation}</p>
          </div>
        )}

        {/* Tafsir */}
        {tafsir && !compact && (
          <div className="mb-4 p-3 bg-bg-surface/50 rounded-lg border border-border">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-medium text-text-muted uppercase tracking-wider">التفسير المختصر</span>
            </div>
            <p className="arabic-text text-text-main line-clamp-3">{tafsir}</p>
          </div>
        )}

        {/* Actions */}
        {showActions && !compact && (
          <div className="flex flex-wrap gap-2 pt-3 border-t border-border">
            <GlassButton
              variant="ghost"
              size="sm"
              iconLeft={<Volume2 className="h-4 w-4" />}
              onClick={() => onPlay?.(surah, ayah)}
              aria-label="استماع للآية"
            >
              استماع
            </GlassButton>
            
            <GlassButton
              variant="ghost"
              size="sm"
              iconLeft={<Copy className="h-4 w-4" />}
              onClick={() => onCopy?.(text)}
              aria-label="نسخ الآية"
            >
              نسخ
            </GlassButton>
            
            <GlassButton
              variant="ghost"
              size="sm"
              iconLeft={<Share2 className="h-4 w-4" />}
              onClick={() => onShare?.(surah, ayah)}
              aria-label="مشاركة الآية"
            >
              مشاركة
            </GlassButton>
          </div>
        )}

        {children}
      </div>
    );
  }
);

VerseCard.displayName = "VerseCard";