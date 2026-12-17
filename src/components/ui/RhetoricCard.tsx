"use client";

import { useState } from "react";
import { forwardRef, HTMLAttributes } from "react";
import { clsx } from "clsx";
import { ChevronDown, BookOpen, Search, Copy } from "lucide-react";
import { GlassButton } from "./GlassButton";

interface RhetoricExample {
  verse: string;
  surah: number;
  ayah: number;
  text: string;
  explanation: string;
}

interface RhetoricCardProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  category: string;
  definition: string;
  examples: RhetoricExample[];
  relatedTerms?: string[];
  isExpanded?: boolean;
  onToggle?: () => void;
  onExampleClick?: (example: RhetoricExample) => void;
  compact?: boolean;
}

export const RhetoricCard = forwardRef<HTMLDivElement, RhetoricCardProps>(
  ({
    className,
    title,
    category,
    definition,
    examples,
    relatedTerms,
    isExpanded = false,
    onToggle,
    onExampleClick,
    compact = false,
    children,
    ...props
  }, ref) => {
    const [localExpanded, setLocalExpanded] = useState(isExpanded);
    const expanded = isExpanded || localExpanded;

    const handleToggle = () => {
      setLocalExpanded(!expanded);
      onToggle?.();
    };

    const formatAyahRef = (surah: number, ayah: number) => {
      const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
      const toArabic = (n: number) => n.toString().split("").map(d => arabicDigits[parseInt(d)]).join("");
      return `${toArabic(surah)}:${toArabic(ayah)}`;
    };

    return (
      <div
        ref={ref}
        className={clsx(
          "glass-card overflow-hidden transition-all duration-300",
          compact && "p-4",
          !compact && "p-5 md:p-6",
          className
        )}
        {...props}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-2">
              <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium">
                {category}
              </span>
            </div>
            <h3 className="text-lg md:text-xl font-bold arabic-heading text-text-main">{title}</h3>
          </div>

          <button
            onClick={handleToggle}
            className={clsx(
              "btn-icon glass transition-transform",
              expanded && "rotate-180"
            )}
            aria-label={expanded ? "طي" : "توسيع"}
            aria-expanded={expanded}
          >
            <ChevronDown className="h-5 w-5 text-text-muted" />
          </button>
        </div>

        {/* Definition */}
        <div className={clsx("mb-4", !expanded && "hidden")}>
          <div className="p-4 bg-bg-surface/50 rounded-lg border border-border">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-text-muted uppercase tracking-wider">التعريف</span>
            </div>
            <p className="arabic-text text-text-main leading-relaxed">{definition}</p>
          </div>
        </div>

        {/* Examples */}
        {examples.length > 0 && (
          <div className={clsx("space-y-3", !expanded && "hidden")}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-text-muted uppercase tracking-wider">
                الأمثلة من القرآن ({examples.length})
              </span>
              {examples.length > 3 && !compact && (
                <GlassButton variant="ghost" size="sm" onClick={handleToggle}>
                  {expanded ? "إظهار أقل" : "إظهار المزيد"}
                  <ChevronDown className="h-4 w-4" />
                </GlassButton>
              )}
            </div>

            <div className="space-y-3">
              {examples.slice(0, expanded || compact ? undefined : 3).map((example, index) => (
                <div
                  key={`${example.surah}-${example.ayah}`}
                  className="glass-card p-4 hover:glass-strong transition-all cursor-pointer"
                  onClick={() => onExampleClick?.(example)}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-2">
                        <span className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium arabic-text">
                          {formatAyahRef(example.surah, example.ayah)}
                        </span>
                        {example.verse && (
                          <span className="px-2 py-1 bg-accent/10 text-accent rounded-full text-xs font-mono">
                            {example.verse}
                          </span>
                        )}
                      </div>
                      <p className="arabic-text quran-text text-text-main">{example.text}</p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onExampleClick?.(example);
                      }}
                      className="btn-icon glass text-text-muted hover:text-primary hover:glass-strong flex-shrink-0"
                      aria-label="عرض التفاصيل"
                    >
                      <Search className="h-4 w-4" />
                    </button>
                  </div>
                  
                  <div className="p-3 bg-bg-surface/50 rounded-lg border border-border">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium text-text-muted">الشرح:</span>
                    </div>
                    <p className="arabic-text text-text-main text-sm">{example.explanation}</p>
                  </div>
                </div>
              ))}
              
              {examples.length > 3 && !expanded && !compact && (
                <div className="text-center py-2 text-text-muted">
                  و {examples.length - 3} أمثلة أخرى...
                </div>
              )}
            </div>
          </div>
        )}

        {/* Related Terms */}
        {relatedTerms && relatedTerms.length > 0 && expanded && (
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm font-medium text-text-muted uppercase tracking-wider">مصطلحات ذات صلة</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {relatedTerms.map((term) => (
                <GlassButton
                  key={term}
                  variant="ghost"
                  size="sm"
                  onClick={() => {/* Navigate to term */}}
                >
                  {term}
                </GlassButton>
              ))}
            </div>
          </div>
        )}

        {/* Collapsed Preview */}
        {!expanded && !compact && (
          <div className="mt-4 p-3 bg-bg-surface/30 rounded-lg text-center">
            <p className="text-text-muted text-sm">
              اضغط للتوسيع وعرض التعريف و {examples.length} مثال{examples.length > 1 ? "ين" : ""}
            </p>
          </div>
        )}

        {children}
      </div>
    );
  }
);

RhetoricCard.displayName = "RhetoricCard";