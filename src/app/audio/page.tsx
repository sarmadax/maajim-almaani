"use client";

import { useState, useMemo } from "react";
import { clsx } from "clsx";
import { 
  Play, Pause, Clock, BookOpen, Filter, X, ChevronDown, Volume2, VolumeX, 
  SkipBack, SkipForward, Mic2, Mic 
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GlassCard, GlassCardContent } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";
import { SearchBox } from "@/components/ui/SearchBox";
import { pdfContent } from "@/data/pdf-content";
import { AudioLesson } from "@/types";

const typeLabels: Record<string, { label: string; color: string; bg: string }> = {
  tafsir: { label: "تفسير", color: "text-primary", bg: "bg-primary/15" },
  tilawah: { label: "تلاوة", color: "text-success", bg: "bg-success/15" },
  tajweed: { label: "تجويد", color: "text-warning", bg: "bg-warning/15" },
};

const surahs = pdfContent.meta.surahs;

const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};

const formatDuration = (str: string): number => {
  const parts = str.split(":").map(Number);
  return parts.length === 2 ? parts[0] * 60 + parts[1] : 0;
};

export default function AudioLibraryPage() {
  const [query, setQuery] = useState("");
  const [selectedSurah, setSelectedSurah] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [showFilters, setShowFilters] = useState(false);
  const [playingLesson, setPlayingLesson] = useState<string | null>(null);
  const [showPlayer, setShowPlayer] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState("0:00");
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);

  const filteredLessons = useMemo(() => {
    return pdfContent.audioLessons.filter((lesson) => {
      const matchesQuery = !query || 
        lesson.title.toLowerCase().includes(query.toLowerCase()) ||
        lesson.surahName.toLowerCase().includes(query.toLowerCase()) ||
        lesson.teacher.toLowerCase().includes(query.toLowerCase()) ||
        lesson.description.toLowerCase().includes(query.toLowerCase());
      
      const matchesSurah = selectedSurah === "all" || lesson.surah === parseInt(selectedSurah);
      const matchesType = selectedType === "all" || lesson.type === selectedType;
      
      return matchesQuery && matchesSurah && matchesType;
    });
  }, [query, selectedSurah, selectedType]);

  const groupedLessons = useMemo(() => {
    const groups: Record<number, typeof pdfContent.audioLessons[0][]> = {};
    filteredLessons.forEach(lesson => {
      if (!groups[lesson.surah]) groups[lesson.surah] = [];
      groups[lesson.surah].push(lesson);
    });
    return groups;
  }, [filteredLessons]);

  const surahOrder = surahs.map(s => s.number).filter(s => groupedLessons[s]);

  const handlePlay = (lesson: AudioLesson) => {
    if (playingLesson === lesson.id) {
      setPlayingLesson(null);
    } else {
      setPlayingLesson(lesson.id);
      setShowPlayer(true);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentTime(parseFloat(e.target.value));
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseFloat(e.target.value);
    setVolume(vol);
    setIsMuted(vol === 0);
  };

  const handleRateChange = (rate: number) => {
    setPlaybackRate(rate);
  };

  const handleSkip = (seconds: number) => {
    setCurrentTime(prev => Math.max(0, Math.min(formatDurationInput(duration), prev + seconds)));
  };

  const formatDurationInput = (str: string | number) => {
    if (typeof str === "number") return str;
    const parts = str.split(":").map(Number);
    return parts.length === 2 ? parts[0] * 60 + parts[1] : 0;
  };

  const totalDuration = formatDurationInput(duration) || filteredLessons.reduce((acc, l) => acc + formatDurationInput(l.duration), 0);

  return (
    <div className="min-h-screen flex flex-col bg-bg-main">
      <Header />
      
      <main className="flex-1">
        {/* Page Header */}
        <section className="py-12 md:py-16 bg-gradient-to-b from-bg-surface/50 to-transparent">
          <div className="container-main">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 glass-subtle rounded-full mb-6 animate-fade-in">
                <Mic2 className="h-4 w-4 text-primary" />
                <span className="px-2 py-0.5 text-xs rounded-full bg-primary/15 text-primary font-medium arabic-text">
                  المكتبة الصوتية
                </span>
                <span className="text-sm text-text-muted arabic-text">{pdfContent.audioLessons.length} درساً صوتياً</span>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold arabic-heading text-text-main mb-4 animate-slide-up">
                المكتبة الصوتية
                <br />
                <span className="text-accent">دروس التفسير والتلاوة</span>
              </h1>
              <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto arabic-text leading-relaxed animate-slide-up" style={{ animationDelay: "100ms" }}>
                دروس تفسيرية للسور المقررة في المنهج - منظمة حسب السور مع مشغل صوتي متطور
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-6 bg-bg-surface/30">
          <div className="container-main">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <StatCard 
                icon={Mic2} 
                value={pdfContent.audioLessons.length} 
                label="إجمالي الدروس" 
                color="primary"
                delay={0}
              />
              <StatCard 
                icon={BookOpen} 
                value={surahs.length} 
                label="السور المقررة" 
                color="success"
                delay={100}
              />
              <StatCard 
                icon={Clock} 
                value={`${Math.round(pdfContent.audioLessons.reduce((acc, l) => acc + formatDurationInput(l.duration), 0) / 60)} ساعة`} 
                label="مدة الإجمالية" 
                color="warning"
                delay={200}
              />
              <StatCard 
                icon={BookOpen} 
                value={pdfContent.meta.team.teachers.length} 
                label="معلمات مشرفات" 
                color="info"
                delay={300}
              />
              <StatCard 
                icon={BookOpen} 
                value={pdfContent.meta.surahs.reduce((acc, s) => acc + s.ayahCount, 0)} 
                label="إجمالي الآيات" 
                color="primary"
                delay={400}
              />
            </div>
          </div>
        </section>

        {/* Search & Filters */}
        <section className="py-8">
          <div className="container-main">
            <div className="max-w-6xl mx-auto">
              {/* Search Box */}
              <GlassCard className="mb-6 animate-fade-in">
                <GlassCardContent className="p-5">
                  <SearchBox
                    placeholder="ابحث في الدروس بالعنوان، السورة، المعلمة، أو الوصف..."
                    onSearch={setQuery}
                    loading={false}
                    autoFocus
                    suggestions={[]}
                  />
                </GlassCardContent>
              </GlassCard>

              {/* Filters */}
              <div className="flex flex-col md:flex-row gap-4 mb-6 animate-slide-up">
                <div className="flex-1">
                  <label className="text-sm font-medium text-text-muted mb-2 block">السورة</label>
                  <select 
                    value={selectedSurah} 
                    onChange={(e) => setSelectedSurah(e.target.value)}
                    className="input-glass w-full"
                  >
                    <option value="all">جميع السور</option>
                    {surahs.map(surah => (
                      <option key={surah.number} value={surah.number.toString()}>
                        سورة {surah.name} ({surah.ayahCount} آية)
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex-1">
                  <label className="text-sm font-medium text-text-muted mb-2 block">نوع الدرس</label>
                  <select 
                    value={selectedType} 
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="input-glass w-full"
                  >
                    <option value="all">جميع الأنواع</option>
                    <option value="tafsir">تفسير</option>
                    <option value="tilawah">تلاوة</option>
                    <option value="tajweed">تجويد</option>
                  </select>
                </div>
                <div className="flex items-end gap-2">
                  <button
                    onClick={() => {
                      setSelectedSurah("all");
                      setSelectedType("all");
                    }}
                    className="btn-ghost text-sm"
                  >
                    <X className="h-4 w-4 ml-1" />
                    مسح الفلاتر
                  </button>
                </div>
              </div>

              {/* Lessons Grid */}
              <div className="space-y-6">
                {surahOrder.length === 0 ? (
                  <GlassCard className="text-center py-12 animate-fade-in">
                    <GlassCardContent>
                      <Clock className="h-16 w-16 mx-auto mb-4 text-text-muted opacity-30" />
                      <h3 className="text-xl font-bold arabic-heading text-text-main mb-2">
                        لا توجد دروس مطابقة
                      </h3>
                      <p className="text-text-muted arabic-text mb-6">
                        جرب تعديل البحث أو الفلاتر
                      </p>
                    </GlassCardContent>
                  </GlassCard>
                ) : (
                  surahOrder.map((surahNum) => {
                    const lessons = groupedLessons[surahNum];
                    const surah = surahs.find(s => s.number === surahNum);
                    return (
                      <section key={surahNum} className="animate-slide-up">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
                              <span className="text-lg font-bold arabic-heading text-primary">{surahNum}</span>
                            </div>
                            <div>
                              <h3 className="text-xl font-bold arabic-heading text-text-main">{surah?.name}</h3>
                              <p className="text-sm text-text-muted">{lessons.length} درساً • {surah?.ayahCount} آية</p>
                            </div>
                          </div>
                          <span className={`px-3 py-1.5 rounded-full text-sm font-medium ${typeLabels.tafsir.bg} text-primary`}>
                            {lessons.length} دروس
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {lessons.map((lesson) => (
                            <LessonCard 
                              key={lesson.id} 
                              lesson={lesson} 
                              onPlay={handlePlay}
                              isPlaying={playingLesson === lesson.id}
                            />
                          ))}
                        </div>
                      </section>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Floating Player */}
        {showPlayer && playingLesson && (
          <div className="fixed bottom-0 left-0 right-0 z-[var(--z-toast)] animate-slide-up">
            <GlassCard className="mx-4 md:mx-auto max-w-3xl mb-4 shadow-2xl border border-border-strong">
              <GlassCardContent className="p-4 md:p-6">
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0 mx-auto md:mx-0">
                    <Mic2 className="h-8 w-8 md:h-10 md:w-10 text-primary" />
                  </div>
                  <div className="flex-1 text-center md:text-right min-w-0">
                    <p className="text-sm text-text-muted arabic-text">جاري التشغيل</p>
                    <h4 className="font-bold arabic-heading text-text-main truncate mb-1">
                      {pdfContent.audioLessons.find(l => l.id === playingLesson)?.title}
                    </h4>
                    <p className="text-sm text-text-muted arabic-text">
                      {pdfContent.audioLessons.find(l => l.id === playingLesson)?.teacher}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap justify-center md:justify-end">
                    <button onClick={() => handleSkip(-10)} className="btn-icon glass text-text-muted hover:text-text-main hover:glass-strong" aria-label="رجوع 10 ثواني">
                      <SkipBack className="h-5 w-5" />
                    </button>
                    <button 
                      onClick={() => setPlayingLesson(null)} 
                      className="btn-primary" 
                      style={{ width: 56, height: 56, borderRadius: '50%' }}
                      aria-label="إيقاف"
                    >
                      <Pause className="h-6 w-6" />
                    </button>
                    <button onClick={() => handleSkip(10)} className="btn-icon glass text-text-muted hover:text-text-main hover:glass-strong" aria-label="تقدم 10 ثواني">
                      <SkipForward className="h-5 w-5" />
                    </button>
                    <button onClick={() => { setShowPlayer(false); setPlayingLesson(null); }} className="btn-icon glass text-text-muted hover:text-text-main hover:glass-strong" aria-label="إغلاق المشغل">
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="mt-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm text-text-muted font-mono w-10 text-right">
                      {formatTime(currentTime)}
                    </span>
                    <input
                      type="range"
                      min="0"
                      max={totalDuration || 100}
                      value={currentTime}
                      onChange={handleSeek}
                      className="flex-1 h-2 bg-bg-surface rounded-full appearance-none cursor-pointer accent-primary"
                    />
                    <span className="text-sm text-text-muted font-mono w-10">
                      {formatTime(totalDuration)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => setIsMuted(!isMuted)} 
                        className="btn-icon glass text-text-muted hover:text-text-main hover:glass-strong"
                        aria-label={isMuted ? "إلغاء كتم الصوت" : "كتم الصوت"}
                      >
                        {isMuted || volume === 0 ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                      </button>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.1"
                        value={isMuted ? 0 : volume}
                        onChange={handleVolumeChange}
                        className="w-24 h-2 bg-bg-surface rounded-full appearance-none cursor-pointer accent-primary"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-text-muted">السرعة:</span>
                      <select 
                        value={playbackRate} 
                        onChange={(e) => handleRateChange(parseFloat(e.target.value))}
                        className="input-glass py-1 px-2 text-xs min-w-[70px]"
                      >
                        {[0.5, 0.75, 1, 1.25, 1.5, 2].map(r => (
                          <option key={r} value={r}>{r}x</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </GlassCardContent>
            </GlassCard>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

function StatCard({ icon: Icon, value, label, color, delay }: { icon: React.ComponentType<{ className?: string }>; value: string | number; label: string; color: "primary" | "success" | "warning" | "info"; delay: number }) {
  const colors = {
    primary: "bg-primary/15 text-primary border-primary/20",
    success: "bg-success/15 text-success border-success/20",
    warning: "bg-warning/15 text-warning border-warning/20",
    info: "bg-info/15 text-info border-info/20",
  };

  return (
    <GlassCard className="text-center animate-fade-in" style={{ animationDelay: `${delay}ms` }}>
      <GlassCardContent className="p-4">
        <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl mx-auto mb-2 ${colors[color]}`}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="text-2xl font-bold arabic-heading text-text-main">{value}</div>
        <div className="text-xs text-text-muted arabic-text">{label}</div>
      </GlassCardContent>
    </GlassCard>
  );
}

function LessonCard({ lesson, onPlay, isPlaying }: { lesson: any; onPlay: (lesson: any) => void; isPlaying: boolean }) {
  const typeInfo = typeLabels[lesson.type];
  
  return (
    <GlassCard className={`transition-all duration-300 ${isPlaying ? "ring-2 ring-primary" : ""}`}>
      <GlassCardContent className="p-4">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-2">
              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${typeInfo.bg} ${typeInfo.color}`}>
                {typeInfo.label}
              </span>
              <span className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-mono">
                {lesson.surahName}
              </span>
              <span className="px-2 py-1 bg-accent/10 text-accent rounded-full text-xs font-mono">
                {lesson.ayahRange.from}-{lesson.ayahRange.to}
              </span>
            </div>
            <h4 className="font-semibold text-text-main arabic-text truncate mb-1">{lesson.title}</h4>
            {lesson.teacher && (
              <p className="text-sm text-text-muted flex items-center gap-1">
                <span className="font-medium">المعلمة:</span>
                <span className="arabic-text">{lesson.teacher}</span>
              </p>
            )}
          </div>
          <div className="flex items-center gap-1.5 text-text-muted flex-shrink-0">
            <Clock className="h-4 w-4" />
            <span className="font-mono text-sm">{lesson.duration}</span>
          </div>
        </div>

        <div className="relative aspect-video rounded-xl overflow-hidden bg-bg-surface mb-3">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${lesson.youtubeId}?rel=0&modestbranding=1&playsinline=1`}
            title={lesson.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          
          {!lesson.youtubeId && (
            <div className="absolute inset-0 flex items-center justify-center bg-bg-surface/50">
              <p className="text-text-muted">المشغل غير متاح</p>
            </div>
          )}
          
          {false && (
            <button
              onClick={() => {}} 
              className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm hover:bg-black/40 transition-colors"
              aria-label="تشغيل الدرس"
            >
              <div className="glass-strong p-4 rounded-full shadow-xl">
                <Play className="h-8 w-8 text-white ml-1" />
              </div>
            </button>
          )}
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border">
          <GlassButton 
            variant={isPlaying ? "secondary" : "primary"} 
            size="sm" 
            fullWidth
            onClick={() => console.log("Play lesson:", lesson.id)}
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {isPlaying ? "إيقاف مؤقت" : "تشغيل"}
          </GlassButton>
        </div>
      </GlassCardContent>
    </GlassCard>
  );
}

