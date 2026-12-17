"use client";

import { forwardRef } from "react";
import { clsx } from "clsx";
import { Play, Pause, Clock, BookOpen, Bookmark, BookmarkCheck } from "lucide-react";
import { GlassButton } from "./GlassButton";
import { AudioPlayer } from "./AudioPlayer";

interface LessonCardProps {
  id: string;
  surah: number;
  surahName: string;
  ayahRange: { from: number; to: number };
  title: string;
  description?: string;
  youtubeUrl: string;
  youtubeId: string;
  duration: string;
  type: "tilawah" | "tafsir" | "tajweed";
  teacher?: string;
  isPlaying?: boolean;
  progress?: number;
  onPlay?: (lesson: LessonCardProps) => void;
  onBookmark?: (id: string) => void;
  isBookmarked?: boolean;
  compact?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

const typeLabels = {
  tilawah: { label: "تلاوة", icon: BookOpen, color: "text-primary" },
  tafsir: { label: "تفسير", icon: BookOpen, color: "text-accent" },
  tajweed: { label: "تجويد", icon: BookOpen, color: "text-success" },
};

const formatAyahRange = (range: { from: number; to: number }) => {
  const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  const toArabic = (n: number) => n.toString().split("").map(d => arabicDigits[parseInt(d)]).join("");
  return `${toArabic(range.from)} - ${toArabic(range.to)}`;
};

export const LessonCard = forwardRef<HTMLDivElement, LessonCardProps>(
  ({
    className,
    id,
    surah,
    surahName,
    ayahRange,
    title,
    description,
    youtubeUrl,
    youtubeId,
    duration,
    type,
    teacher,
    isPlaying = false,
    progress = 0,
    onPlay,
    onBookmark,
    isBookmarked = false,
    compact = false,
    children,
    ...props
  }, ref) => {
    const TypeIcon = typeLabels[type].icon;
    const typeColor = typeLabels[type].color;

    const embedUrl = `https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0&modestbranding=1&playsinline=1`;

    return (
      <div
        ref={ref}
        className={clsx(
          "glass-card relative overflow-hidden transition-all duration-300",
          compact && "p-4",
          !compact && "p-5 md:p-6",
          isPlaying && "ring-2 ring-primary",
          className
        )}
        {...props}
      >
        {/* Bookmark */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onBookmark?.(id);
          }}
          className="absolute top-4 left-4 z-10 btn-icon glass text-text-muted hover:text-accent hover:glass-strong"
          aria-label={isBookmarked ? "إزالة من المفضلة" : "إضافة للمفضلة"}
          aria-pressed={isBookmarked}
        >
          {isBookmarked ? <BookmarkCheck className="h-5 w-5 text-accent" /> : <Bookmark className="h-5 w-5" />}
        </button>

        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-2">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${typeColor} bg-current/10`}>
                <TypeIcon className="h-3 w-3 inline-block ml-1" />
                {typeLabels[type].label}
              </span>
              <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium arabic-text">
                {surahName}
              </span>
              <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-mono">
                {formatAyahRange(ayahRange)}
              </span>
            </div>

            <h3 className="font-semibold text-text-main arabic-text truncate">{title}</h3>
            
            {teacher && (
              <p className="text-sm text-text-muted mt-1 flex items-center gap-1">
                <span className="font-medium">المعلم:</span>
                <span className="arabic-text">{teacher}</span>
              </p>
            )}
          </div>

          {/* Duration */}
          <div className="flex items-center gap-1.5 text-sm text-text-muted flex-shrink-0">
            <Clock className="h-4 w-4" />
            <span className="font-mono">{duration}</span>
          </div>
        </div>

        {/* Description */}
        {description && !compact && (
          <p className="text-text-muted arabic-text line-clamp-2 mb-4">{description}</p>
        )}

        {/* Embedded Player */}
        <div className="relative aspect-video rounded-lg overflow-hidden bg-bg-surface mb-4">
          <iframe
            src={embedUrl}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          
          {/* Play Overlay when not playing */}
          {!isPlaying && (
            <button
              onClick={() => onPlay?.({ id, surah, surahName, ayahRange, title, youtubeUrl, youtubeId, duration, type, teacher } as LessonCardProps)}
              className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm hover:bg-black/40 transition-colors"
              aria-label="تشغيل الدرس"
            >
              <div className="glass-strong p-4 rounded-full shadow-xl animate-scale-in">
                <Play className="h-8 w-8 text-white ml-1" />
              </div>
            </button>
          )}

          {/* Playing Indicator */}
          {isPlaying && (
            <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2 py-1 bg-primary/90 text-white rounded-full text-xs font-medium">
              <span className="h-2 w-2 bg-white rounded-full animate-pulse" />
              جاري التشغيل
            </div>
          )}

          {/* Progress Bar Overlay */}
          {isPlaying && progress > 0 && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary/20">
              <div
                className="h-full bg-primary transition-all duration-100"
                style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
              />
            </div>
          )}
        </div>

        {/* Compact Actions */}
        {compact && (
          <div className="flex items-center justify-between pt-3 border-t border-border">
            <GlassButton
              variant={isPlaying ? "secondary" : "primary"}
              size="sm"
              iconLeft={isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              onClick={() => onPlay?.({ id, surah, surahName, ayahRange, title, youtubeUrl, youtubeId, duration, type, teacher } as LessonCardProps)}
            >
              {isPlaying ? "إيقاف" : "تشغيل"}
            </GlassButton>
            
            <div className="flex items-center gap-2">
              <GlassButton variant="ghost" size="icon" onClick={() => onBookmark?.(id)} aria-label={isBookmarked ? "إزالة من المفضلة" : "إضافة للمفضلة"}>
                {isBookmarked ? <BookmarkCheck className="h-5 w-5 text-accent" /> : <Bookmark className="h-5 w-5" />}
              </GlassButton>
            </div>
          </div>
        )}

        {children}
      </div>
    );
  }
);

LessonCard.displayName = "LessonCard";