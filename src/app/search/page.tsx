"use client";

import { useState, useEffect, useMemo } from "react";
import { clsx } from "clsx";
import { Search, Filter, X, ChevronDown, BookOpen, Zap, Users, BookMarked, Trophy, GraduationCap, Mic2 } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GlassCard, GlassCardContent } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";
import { SearchBox } from "@/components/ui/SearchBox";
import { WordCard } from "@/components/ui/WordCard";
import { pdfContent } from "@/data/pdf-content";
import { Word, SearchResult, AudioLesson, Surah } from "@/types";

const searchTypes = [
  { value: "all", label: "الكل", icon: Search },
  { value: "word", label: "كلمة", icon: BookOpen },
  { value: "root", label: "جذر", icon: Zap },
  { value: "student", label: "طالب/ة", icon: GraduationCap },
  { value: "teacher", label: "معلم/ة", icon: Users },
  { value: "lesson", label: "درس", icon: Mic2 },
  { value: "surah", label: "سورة", icon: BookMarked },
  { value: "rhetoric", label: "بلاغي", icon: Trophy },
];

const surahs: Surah[] = pdfContent.meta.surahs;

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [searchType, setSearchType] = useState<SearchResult['type']>("all");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    if (typeof window !== "undefined") {
      return JSON.parse(localStorage.getItem("recentSearches") || "[]");
    }
    return [];
  });

  // Build searchable data from PDF content
  const searchableData = useMemo(() => {
    const items: SearchResult[] = [];

    // Words
    pdfContent.words.forEach((word: Word) => {
      items.push({
        id: `word-${word.id}`,
        type: "word",
        title: word.word,
        subtitle: `الجذر: ${word.root} • سورة ${word.surah}:${word.ayah}`,
        description: word.meanings[0]?.text?.substring(0, 100) + "...",
        href: `/word/${word.id}`,
        metadata: {
          root: word.root,
          surah: word.surah.toString(),
          ayah: word.ayah.toString(),
        }
      });
    });

    // Students
    pdfContent.meta.team.students.forEach((name: string) => {
      items.push({
        id: `student-${name}`,
        type: "student",
        title: name,
        subtitle: "طالبة مشاركة في مبادرة آية وحياة",
        description: "طالبة في الصف الأول الثانوي - الشعبة 4",
        href: `/student/${name}`,
        metadata: {
          role: "طالب/ة",
          initiative: "آية وحياة",
        }
      });
    });

    // Teachers
    pdfContent.meta.team.teachers.forEach((name: string) => {
      items.push({
        id: `teacher-${name}`,
        type: "teacher",
        title: name,
        subtitle: "معلمة في مبادرة آية وحياة",
        description: "مشرفة على إعداد المعجم والمحتوى التعليمي",
        href: `/teacher/${name}`,
        metadata: {
          role: "معلم/ة",
          initiative: "آية وحياة",
        }
      });
    });

    // Supervisor
    items.push({
      id: `supervisor-${pdfContent.meta.team.supervisor}`,
      type: "teacher",
      title: pdfContent.meta.team.supervisor,
      subtitle: "مديرة المدرسة - مشرفة المبادرة",
      description: "مشرفة عامة على مبادرة آية وحياة",
      href: `/supervisor/${pdfContent.meta.team.supervisor}`,
      metadata: {
        role: "مشرفة",
        initiative: "آية وحياة",
      }
    });

    // Audio Lessons
    pdfContent.audioLessons.forEach((lesson: AudioLesson) => {
      items.push({
        id: `lesson-${lesson.id}`,
        type: "lesson",
        title: lesson.title,
        subtitle: `${lesson.surahName} • الآيات ${lesson.ayahRange.from}-${lesson.ayahRange.to}`,
        description: lesson.description,
        href: `/audio/${lesson.id}`,
        metadata: {
          surah: lesson.surah.toString(),
          teacher: lesson.teacher,
          duration: lesson.duration,
          type: lesson.type,
        }
      });
    });

    // Surahs
    surahs.forEach((surah: Surah) => {
      items.push({
        id: `surah-${surah.number}`,
        type: "surah",
        title: `سورة ${surah.name}`,
        subtitle: `${surah.ayahCount} آية`,
        description: surah.ranges ? `المقاطع المقررة: ${surah.ranges.join("، ")}` : surah.range ? `الآيات ${surah.range.from}-${surah.range.to}` : "",
        href: `/quran/${surah.number}`,
        metadata: {
          ayahCount: surah.ayahCount.toString(),
        }
      });
    });

    // Rhetoric categories
    pdfContent.rhetoricCategories.forEach((cat) => {
      items.push({
        id: `rhetoric-${cat.id}`,
        type: "rhetoric",
        title: cat.name,
        subtitle: "فن بلاغي",
        description: cat.description,
        href: `/rhetoric/${cat.id}`,
        metadata: {
          category: "بلاغي",
        }
      });
    });

    return items;
  }, []);

  const handleSearch = (q: string) => {
    setQuery(q);
    if (!q.trim()) {
      setResults([]);
      return;
    }
    setLoading(true);
    
    // Debounce search
    setTimeout(() => {
      const lowerQuery = q.toLowerCase().trim();
      const filtered = searchableData.filter(item => {
        const matchesType = searchType === "all" || item.type === searchType;
        const matchesQuery = 
          item.title.toLowerCase().includes(lowerQuery) ||
          item.subtitle?.toLowerCase().includes(lowerQuery) ||
          item.description?.toLowerCase().includes(lowerQuery) ||
          Object.values(item.metadata || {}).some(v => v.toLowerCase().includes(lowerQuery));
        
        return matchesType && matchesQuery;
      });
      
      setResults(filtered.slice(0, 50));
      setLoading(false);
    }, 150);
  };

  const handleResultClick = (result: SearchResult) => {
    // Add to recent searches
    if (query.trim()) {
      const updated = [query, ...recentSearches.filter(s => s !== query)].slice(0, 10);
      setRecentSearches(updated);
      localStorage.setItem("recentSearches", JSON.stringify(updated));
    }
    // Navigation would happen via href
    console.log("Navigate to:", result.href);
  };

  const handleSearchTypeChange = (type: SearchResult['type']) => {
    setSearchType(type);
    if (query.trim()) {
      handleSearch(query);
    }
  };

  const handleClearRecent = () => {
    setRecentSearches([]);
    localStorage.removeItem("recentSearches");
  };

  const handleRecentClick = (recent: string) => {
    setQuery(recent);
    handleSearch(recent);
  };

  return (
    <div className="min-h-screen flex flex-col bg-bg-main">
      <Header />
      
      <main className="flex-1">
        {/* Page Header */}
        <section className="py-12 md:py-16 bg-gradient-to-b from-bg-surface/50 to-transparent">
          <div className="container-main">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 glass-subtle rounded-full mb-6 animate-fade-in">
                <span className="px-2 py-0.5 text-xs rounded-full bg-primary/15 text-primary font-medium arabic-text">
                  معجم المعاني والإعجاز البياني
                </span>
                <span className="text-sm text-text-muted arabic-text">البحث الشامل في المعجم والمكتبة الصوتية والفريق</span>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold arabic-heading text-text-main mb-4 animate-slide-up">
                البحث المتقدم
              </h1>
              <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto arabic-text leading-relaxed animate-slide-up" style="animation-delay: 100ms;">
                ابحث في الكلمات، الجذور، الآيات، الطلاب، المعلمات، الدروس الصوتية، السور، والفنون البلاغية
              </p>
            </div>
          </div>
        </section>

        {/* Search Interface */}
        <section className="py-8">
          <div className="container-main">
            <div className="max-w-5xl mx-auto">
              {/* Search Box */}
              <GlassCard className="mb-6 animate-fade-in">
                <GlassCardContent className="p-6">
                  <SearchBox
                    placeholder="ابحث عن كلمة، جذر، طالب/ة، معلم/ة، درس، سورة، أو فن بلاغي..."
                    value={query}
                    onChange={setQuery}
                    onSearch={handleSearch}
                    loading={loading}
                    autoFocus
                    suggestions={[]}
                    recentSearches={recentSearches}
                    onRecentClick={handleRecentClick}
                    onClearRecent={handleClearRecent}
                    showRecent={recentSearches.length > 0}
                  />
                </GlassCardContent>
              </GlassCard>

              {/* Search Type Tabs */}
              <div className="flex flex-wrap gap-2 mb-6 animate-slide-up" role="tablist" style="animation-delay: 100ms;">
                {searchTypes.map((type) => (
                  <button
                    key={type.value}
                    onClick={() => handleSearchTypeChange(type.value as SearchResult['type'])}
                    className={clsx(
                      "px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-250",
                      "flex items-center gap-2",
                      searchType === type.value
                        ? "glass-strong text-text-main shadow-lg"
                        : "text-text-muted hover:text-text-main hover:bg-glass-bg"
                    )}
                    role="tab"
                    aria-selected={searchType === type.value}
                  >
                    <type.icon className="h-4 w-4" />
                    {type.label}
                  </button>
                ))}
              </div>

              {/* Filters */}
              <div className="flex items-center justify-between mb-6 animate-slide-up" style="animation-delay: 150ms;">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="btn-icon glass text-text-muted hover:text-text-main hover:glass-strong"
                  aria-label={showFilters ? "إخفاء الفلاتر" : "إظهار الفلاتر"}
                  aria-expanded={showFilters}
                >
                  <Filter className={clsx("h-5 w-5", showFilters && "text-primary")} />
                </button>
              </div>

              {showFilters && (
                <GlassCard className="mb-6 animate-slide-down">
                  <GlassCardContent className="p-4">
                    <div className="flex flex-wrap gap-3">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-text-muted">السورة:</span>
                        <select className="input-glass py-2 px-3 text-sm min-w-[150px]">
                          <option value="all">الكل</option>
                          {surahs.map((surah) => (
                            <option key={surah.number} value={surah.number.toString()}>
                              {surah.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-text-muted">القسم:</span>
                        <select className="input-glass py-2 px-3 text-sm min-w-[150px]">
                          <option value="all">الكل</option>
                          <option value="word">كلمة</option>
                          <option value="root">جذر</option>
                          <option value="student">طالب/ة</option>
                          <option value="teacher">معلم/ة</option>
                          <option value="lesson">درس صوتي</option>
                          <option value="surah">سورة</option>
                          <option value="rhetoric">بلاغي</option>
                        </select>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-text-muted">المعلمة:</span>
                        <select className="input-glass py-2 px-3 text-sm min-w-[150px]">
                          <option value="all">الكل</option>
                          {pdfContent.meta.team.teachers.map((teacher) => (
                            <option key={teacher} value={teacher}>{teacher}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </GlassCardContent>
                </GlassCard>
              )}

              {/* Results Stats */}
              {query && (
                <div className="mb-4 flex items-center justify-between text-sm text-text-muted animate-fade-in">
                  <span>{results.length} نتيجة لـ <span className="font-medium text-text-main">"{query}"</span></span>
                  <span className="text-text-light">النوع: {searchType === "all" ? "الكل" : searchTypes.find(t => t.value === searchType)?.label}</span>
                </div>
              )}

              {/* Results */}
              <div className="space-y-4">
                {loading ? (
                  <div className="space-y-4" role="status" aria-label="جاري البحث">
                    {[1, 2, 3, 4].map((i) => (
                      <GlassCard key={i} className="animate-pulse-slow">
                        <GlassCardContent>
                          <div className="flex gap-4">
                            <div className="skeleton h-8 w-32 rounded" />
                            <div className="skeleton h-4 w-48 rounded" />
                          </div>
                        </GlassCardContent>
                      </GlassCard>
                    ))}
                  </div>
                ) : results.length > 0 ? (
                  results.map((result, index) => (
                    <SearchResultCard
                      key={result.id}
                      result={result}
                      index={index}
                      onClick={() => handleResultClick(result)}
                    />
                  ))
                ) : query ? (
                  <GlassCard className="text-center py-16 animate-fade-in">
                    <GlassCardContent>
                      <Search className="h-16 w-16 mx-auto mb-4 text-text-muted opacity-30" />
                      <h3 className="text-xl font-bold arabic-heading text-text-main mb-2">
                        لا توجد نتائج لـ <span className="text-primary">"{query}"</span>
                      </h3>
                      <p className="text-text-muted arabic-text mb-6 max-w-md mx-auto">
                        جرب كلمات أخرى، أو تحقق من الإملاء، أو استخدم مصطلحات بديلة
                      </p>
                      <div className="flex flex-wrap justify-center gap-2">
                        {["كلمة", "جذر", "طالب/ة", "سورة", "درس", "بلاغي"].map((suggestion) => (
                          <GlassButton
                            key={suggestion}
                            variant="ghost"
                            size="sm"
                            onClick={() => { setQuery(suggestion); handleSearch(suggestion); }}
                          >
                            جرب: {suggestion}
                          </GlassButton>
                        ))}
                      </div>
                    </GlassCardContent>
                  </GlassCard>
                ) : (
                  <GlassCard className="text-center py-16 animate-fade-in">
                    <GlassCardContent>
                      <Search className="h-16 w-16 mx-auto mb-4 text-text-muted opacity-30" />
                      <h3 className="text-xl font-bold arabic-heading text-text-main mb-2">
                        ابدأ البحث
                      </h3>
                      <p className="text-text-muted arabic-text max-w-md mx-auto mb-8">
                        ابحث في الكلمات القرآنية، الجذور اللغوية، أسماء الطالبات والمعلمات، الدروس الصوتية، السور، والفنون البلاغية
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-xl mx-auto">
                        {[
                          { label: "كلمة", icon: BookOpen, query: "رحمن" },
                          { label: "جذر", icon: Zap, query: "ر ح م" },
                          { label: "طالب/ة", icon: GraduationCap, query: "سدرة" },
                          { label: "درس", icon: Mic2, query: "الفاتحة" },
                        ].map((item) => (
                          <GlassButton
                            key={item.label}
                            variant="ghost"
                            onClick={() => { setQuery(item.query); handleSearch(item.query); }}
                            className="flex flex-col items-center gap-2 p-4"
                          >
                            <item.icon className="h-6 w-6 text-primary" />
                            <span className="text-sm font-medium arabic-text">{item.label}</span>
                          </GlassButton>
                        ))}
                      </div>
                    </GlassCardContent>
                  </GlassCard>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

// Search Result Card Component
function SearchResultCard({ result, index, onClick }: { result: SearchResult; index: number; onClick: () => void }) {
  const typeIcons: Record<string, React.ReactNode> = {
    word: <BookOpen className="h-5 w-5 text-primary" />,
    root: <Zap className="h-5 w-5 text-accent" />,
    student: <GraduationCap className="h-5 w-5 text-success" />,
    teacher: <Users className="h-5 w-5 text-info" />,
    lesson: <Mic2 className="h-5 w-5 text-warning" />,
    surah: <BookMarked className="h-5 w-5 text-primary" />,
    rhetoric: <Trophy className="h-5 w-5 text-accent" />,
  };

  const typeLabels: Record<string, string> = {
    word: "كلمة",
    root: "جذر",
    student: "طالب/ة",
    teacher: "معلم/ة",
    lesson: "درس صوتي",
    surah: "سورة",
    rhetoric: "بلاغي",
  };

  const typeColors: Record<string, string> = {
    word: "bg-primary/15 text-primary border-primary/20",
    root: "bg-accent/15 text-accent border-accent/20",
    student: "bg-success/15 text-success border-success/20",
    teacher: "bg-info/15 text-info border-info/20",
    lesson: "bg-warning/15 text-warning border-warning/20",
    surah: "bg-primary/15 text-primary border-primary/20",
    rhetoric: "bg-accent/15 text-accent border-accent/20",
  };

  return (
    <GlassCard 
      className="stagger-item cursor-pointer hover:glass-strong hover:-translate-y-1"
      style={{ animationDelay: `${(index + 1) * 80}ms` }}
      onClick={onClick}
    >
      <GlassCardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-2">
              <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${typeColors[result.type] || "bg-primary/15 text-primary border-primary/20"}`}>
                {typeLabels[result.type] || result.type}
              </span>
            </div>
            <h3 className="text-lg font-bold arabic-heading text-text-main truncate mb-1">{result.title}</h3>
            {result.subtitle && (
              <p className="text-sm text-text-muted arabic-text truncate">{result.subtitle}</p>
            )}
            {result.description && (
              <p className="text-sm text-text-muted arabic-text line-clamp-2 mt-1">{result.description}</p>
            )}
            {result.metadata && (
              <div className="flex flex-wrap gap-2 mt-3">
                {Object.entries(result.metadata).slice(0, 3).map(([key, value]) => (
                  <span key={key} className="px-2 py-0.5 text-xs rounded-full bg-bg-surface text-text-muted border border-border">
                    {key}: {value}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="flex-shrink-0 ml-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
              {typeIcons[result.type] || <Search className="h-6 w-6 text-primary" />}
            </div>
          </div>
        </div>
      </GlassCardContent>
    </GlassCard>
  );
}
