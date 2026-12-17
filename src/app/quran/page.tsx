"use client";

import { useState, useMemo } from "react";
import { clsx } from "clsx";
import { BookOpen, Search, Filter, ChevronDown, Clock, Play, Mic2 } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GlassCard, GlassCardContent } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";
import { SearchBox } from "@/components/ui/SearchBox";
import { pdfContent } from "@/data/pdf-content";

const surahs = pdfContent.meta.surahs;

export default function QuranPage() {
  const [query, setQuery] = useState("");
  const [selectedSurah, setSelectedSurah] = useState<number | "all">("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filteredSurahs = useMemo(() => {
    if (!query.trim()) return surahs;
    const lower = query.toLowerCase();
    return surahs.filter(s => 
      s.name.toLowerCase().includes(lower) ||
      s.ayahCount.toString().includes(lower)
    );
  }, [query]);

  const surahGrid = (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {filteredSurahs.map((surah, index) => (
        <SurahCard key={surah.number} surah={surah} index={index} />
      ))}
    </div>
  );

  const surahList = (
    <div className="space-y-3">
      {filteredSurahs.map((surah, index) => (
        <SurahListCard key={surah.number} surah={surah} index={index} />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-bg-main">
      <Header />
      
      <main className="flex-1">
        {/* Page Header */}
        <section className="py-12 md:py-16 bg-gradient-to-b from-bg-surface/50 to-transparent">
          <div className="container-main">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 glass-subtle rounded-full mb-6 animate-fade-in">
                <BookOpen className="h-4 w-4 text-primary" />
                <span className="px-2 py-0.5 text-xs rounded-full bg-primary/15 text-primary font-medium arabic-text">
                  القرآن الكريم
                </span>
                <span className="text-sm text-text-muted arabic-text">{surahs.length} سورة مقررة</span>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold arabic-heading text-text-main mb-4 animate-slide-up">
                القرآن الكريم
                <br />
                <span className="text-accent">السور المقررة</span>
              </h1>
              <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto arabic-text leading-relaxed animate-slide-up" style={{ animationDelay: "100ms" }}>
                تصفح السور المقررة في المنهج مع الآيات، التفسير، والإعجاز البياني
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-6 bg-bg-surface/30">
          <div className="container-main">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatCard 
                icon={BookOpen} 
                value={surahs.length} 
                label="السور المقررة" 
                color="primary"
                delay={0}
              />
              <StatCard 
                icon={Clock} 
                value={surahs.reduce((acc, s) => acc + s.ayahCount, 0)} 
                label="إجمالي الآيات" 
                color="success"
                delay={100}
              />
              <StatCard 
                icon={Clock} 
                value={pdfContent.audioLessons.length} 
                label="دروس صوتية" 
                color="warning"
                delay={200}
              />
              <StatCard 
                icon={Clock} 
                value={pdfContent.rhetoricCategories.length} 
                label="فنون بلاغية" 
                color="info"
                delay={300}
              />
            </div>
          </div>
        </section>

        {/* Search & View Toggle */}
        <section className="py-8">
          <div className="container-main">
            <div className="max-w-6xl mx-auto">
              <GlassCard className="mb-6 animate-fade-in">
                <GlassCardContent className="p-5">
                  <SearchBox
                    placeholder="ابحث عن سورة بالاسم أو عدد الآيات..."
                    value={query}
                    onChange={setQuery}
                    autoFocus
                    suggestions={[]}
                  />
                </GlassCardContent>
              </GlassCard>

              <div className="flex items-center justify-between mb-6 animate-slide-up">
                <div className="flex items-center gap-2">
                  <label className="text-sm font-medium text-text-muted">عرض:</label>
                  <div className="flex bg-bg-surface rounded-xl p-1">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={clsx(
                        "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                        viewMode === "grid"
                          ? "glass-strong text-text-main"
                          : "text-text-muted hover:text-text-main"
                      )}
                    >
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={clsx(
                        "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                        viewMode === "list"
                          ? "glass-strong text-text-main"
                          : "text-text-muted hover:text-text-main"
                      )}
                    >
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Surahs Grid/List */}
        <section className="py-8">
          <div className="container-main">
            <div className="max-w-6xl mx-auto">
              {viewMode === "grid" ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {filteredSurahs.map((surah, index) => (
                    <SurahCard key={surah.number} surah={surah} index={index} />
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredSurahs.map((surah, index) => (
                    <SurahListCard key={surah.number} surah={surah} index={index} />
                  ))}
                </div>
              )}

              {filteredSurahs.length === 0 && (
                <GlassCard className="text-center py-12 animate-fade-in">
                  <GlassCardContent>
                    <BookOpen className="h-16 w-16 mx-auto mb-4 text-text-muted opacity-30" />
                    <h3 className="text-xl font-bold arabic-heading text-text-main mb-2">
                      لا توجد سور مطابقة
                    </h3>
                    <p className="text-text-muted arabic-text">
                      جرب تعديل البحث
                    </p>
                  </GlassCardContent>
                </GlassCard>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function StatCard({ icon: Icon, value, label, color, delay }: { icon: React.ComponentType<{ className?: string }>; value: number; label: string; color: "primary" | "success" | "warning" | "info"; delay: number }) {
  const colors = {
    primary: "bg-primary/15 text-primary border-primary/20",
    success: "bg-success/15 text-success border-success/20",
    warning: "bg-warning/15 text-warning border-warning/20",
    info: "bg-info/15 text-info border-info/20",
  };

  return (
    <GlassCard className="text-center animate-fade-in" style={{ animationDelay: `${delay}ms` }}>
      <GlassCardContent className="p-4">
        <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl mx-auto mb-3 ${colors[color]}`}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="text-2xl font-bold arabic-heading text-text-main">{value}</div>
        <div className="text-xs text-text-muted arabic-text">{label}</div>
      </GlassCardContent>
    </GlassCard>
  );
}

function SurahCard({ surah, index }: { surah: any; index: number }) {
  return (
    <GlassCard className="stagger-item hover:glass-strong hover:-translate-y-1" style={{ animationDelay: `${(index + 1) * 80}ms` }}>
      <GlassCardContent className="p-5">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0">
            <span className="text-2xl font-bold arabic-heading text-primary">{surah.number}</span>
          </div>
          <div className="flex-1 min-w-0 text-right">
            <h3 className="text-xl font-bold arabic-heading text-text-main mb-1">{surah.name}</h3>
            <p className="text-sm text-text-muted">{surah.ayahCount} آية</p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap mb-4">
          <span className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium arabic-text">
            السور المقررة
          </span>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <Clock className="h-4 w-4" />
            <span className="font-mono">{surah.ayahCount} آية</span>
          </div>
          <div className="flex items-center gap-2">
            <GlassButton variant="ghost" size="sm" iconRight={<Clock className="h-4 w-4" />}>
              عرض السورة
            </GlassButton>
          </div>
        </div>
      </GlassCardContent>
    </GlassCard>
  );
}

function SurahListCard({ surah, index }: { surah: any; index: number }) {
  return (
    <GlassCard className="stagger-item hover:glass-strong" style={{ animationDelay: `${(index + 1) * 50}ms` }}>
      <GlassCardContent className="p-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0">
              <span className="text-lg font-bold arabic-heading text-primary">{surah.number}</span>
            </div>
            <div className="min-w-0">
              <h3 className="text-lg font-bold arabic-heading text-text-main truncate">{surah.name}</h3>
              <p className="text-sm text-text-muted">{surah.ayahCount} آية</p>
            </div>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-mono">{surah.ayahCount} آية</span>
            <GlassButton variant="ghost" size="sm" iconRight={<Clock className="h-4 w-4" />}>
              عرض
            </GlassButton>
          </div>
        </div>
      </GlassCardContent>
    </GlassCard>
  );
}