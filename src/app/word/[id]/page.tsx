"use client";

import { useParams } from "next/navigation";
import { Suspense } from "react";
import { useMemo } from "react";
import { clsx } from "clsx";
import { BookOpen, Zap, Search, Copy, ExternalLink, ArrowLeft, Heart, Bookmark, BookmarkCheck, Tag, Trophy, Sparkles } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GlassCard, GlassCardContent } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";
import { pdfContent } from "@/data/pdf-content";
import { Word } from "@/types";

function WordDetailPageContent() {
  const params = useParams();
  const wordId = parseInt(params.id as string);

  const word = useMemo(() => 
    pdfContent.words.find((w: Word) => w.id === wordId), 
    [wordId]
  );

  if (!word) {
    return (
      <div className="min-h-screen flex flex-col bg-bg-main">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <GlassCard className="max-w-md w-full mx-4">
            <GlassCardContent className="p-8 text-center">
              <BookOpen className="h-16 w-16 mx-auto mb-4 text-text-muted opacity-30" />
              <h2 className="text-xl font-bold arabic-heading text-text-main mb-2">
                الكلمة غير موجودة
              </h2>
              <p className="text-text-muted arabic-text mb-6">
                لم يتم العثور على الكلمة المطلوبة
              </p>
              <a href="/search">
                <GlassButton variant="primary" iconRight={<ArrowLeft className="h-4 w-4" />}>
                  العودة للبحث
                </GlassButton>
              </a>
            </GlassCardContent>
          </GlassCard>
        </main>
        <Footer />
      </div>
    );
  }

  const formatAyahRef = (surah: number, ayah: number) => {
    const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
    const toArabic = (n: number) => n.toString().split("").map(d => arabicDigits[parseInt(d)]).join("");
    return `${toArabic(surah)}:${toArabic(ayah)}`;
  };

  const surah = pdfContent.meta.surahs.find(s => s.number === word.surah);

  return (
    <div className="min-h-screen flex flex-col bg-bg-main">
      <Header />
      
      <main className="flex-1">
        {/* Breadcrumb */}
        <section className="py-4 bg-bg-surface/30 border-b border-border">
          <div className="container-main">
            <nav className="flex items-center gap-2 text-sm" aria-label="مسار التنقل">
              <a href="/" className="text-text-muted hover:text-primary transition-colors flex items-center gap-1">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                <span className="arabic-text">الرئيسية</span>
              </a>
              <span className="text-text-light">/</span>
              <a href="/search" className="text-text-muted hover:text-primary transition-colors arabic-text">البحث</a>
              <span className="text-text-light">/</span>
              <span className="text-text-main font-medium arabic-text truncate max-w-[200px]">{word.word}</span>
            </nav>
          </div>
        </section>

        {/* Word Header */}
        <section className="py-8 md:py-12 bg-gradient-to-b from-bg-surface/30 to-transparent">
          <div className="container-main">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-start justify-between gap-4 mb-6 animate-fade-in">
                <div className="flex-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 glass-subtle rounded-full mb-4">
                    <Tag className="h-3.5 w-3.5 text-primary" />
                    <span className="px-2 py-0.5 text-xs rounded-full bg-primary/15 text-primary font-medium arabic-text">
                      كلمة قرآنية
                    </span>
                    <span className="px-2 py-0.5 text-xs rounded-full bg-accent/15 text-accent font-mono">
                      سورة {surah?.name} : {word.ayah}
                    </span>
                  </div>
                  
                  <div className="flex items-baseline gap-4 flex-wrap mb-3">
                    <h1 className="text-4xl md:text-5xl font-bold arabic-heading text-text-main">{word.word}</h1>
                    {word.transliteration && (
                      <span className="text-lg text-text-muted font-mono opacity-80">{word.transliteration}</span>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-4 flex-wrap text-sm text-text-muted">
                    <span className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 text-primary rounded-full font-mono">
                      <Zap className="h-4 w-4" />
                      الجذر: {word.root}
                    </span>
                    <span className="flex items-center gap-1.5 px-3 py-1.5 bg-accent/15 text-accent rounded-full font-mono">
                      <BookOpen className="h-4 w-4" />
                      سورة {surah?.name} : {word.ayah}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button className="btn-icon glass text-text-muted hover:text-accent hover:glass-strong" aria-label="إضافة للمفضلة">
                    <Bookmark className="h-5 w-5" />
                  </button>
                  <button className="btn-icon glass text-text-muted hover:text-primary hover:glass-strong" aria-label="مشاركة">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.488 9 12c0-.488-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-8.758 0l6.632-3.316m0 0a3 3 0 105.196 0l6.632 3.316m-8.758 0l-6.632 3.316m0 0a3 3 0 10-5.196 0" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-8">
          <div className="container-main">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Meanings */}
                  <GlassCard className="animate-slide-up">
                    <GlassCardContent className="p-6">
                      <div className="flex items-center justify-between mb-5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
                            <BookOpen className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h2 className="text-xl font-bold arabic-heading text-text-main">المعاني اللغوية</h2>
                            <p className="text-sm text-text-muted arabic-text">معاني الكلمة في سياق الآية</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        {word.meanings.map((meaning, mIndex) => (
                          <div key={meaning.id} className="glass-subtle p-5 rounded-xl border border-border">
                            <div className="flex items-start gap-4">
                              <span className="flex-shrink-0 w-8 h-8 rounded-xl bg-primary/15 flex items-center justify-center text-sm font-bold text-primary">
                                {mIndex + 1}
                              </span>
                              <div className="flex-1">
                                <p className="arabic-text text-text-main leading-relaxed">{meaning.text}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                        
                        {word.meanings.length === 0 && (
                          <div className="text-center py-8 text-text-muted">
                            <BookOpen className="h-12 w-12 mx-auto mb-3 text-text-muted opacity-30" />
                            <p className="arabic-text">لا توجد معاني مسجلة لهذه الكلمة بعد</p>
                          </div>
                        )}
                      </div>
                    </GlassCardContent>
                  </GlassCard>

                  {/* Derivations */}
                  {word.derivations && word.derivations.length > 0 && (
                    <GlassCard className="animate-slide-up" style={{ animationDelay: "100ms" }}>
                      <GlassCardContent className="p-6">
                        <div className="flex items-center justify-between mb-5">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center">
                              <Zap className="h-5 w-5 text-accent" />
                            </div>
                            <div>
                              <h2 className="text-xl font-bold arabic-heading text-text-main">المشتقات اللغوية</h2>
                              <p className="text-sm text-text-muted arabic-text">{word.derivations.length} مشتق</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                          {word.derivations.map((deriv, dIndex) => (
                            <GlassCard key={deriv.word} className="p-4 hover:glass-strong transition-all">
                              <GlassCardContent className="p-4">
                                <div className="flex items-center gap-3">
                                  <span className="flex-shrink-0 w-8 h-8 rounded-xl bg-accent/15 flex items-center justify-center text-sm font-bold text-accent">
                                    {dIndex + 1}
                                  </span>
                                  <div className="flex-1 min-w-0">
                                    <h4 className="font-semibold arabic-text text-text-main truncate">{deriv.word}</h4>
                                    <p className="text-sm text-text-muted arabic-text">{deriv.meaning}</p>
                                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-bg-surface text-text-muted border border-border mt-1">
                                      {deriv.type}
                                    </span>
                                  </div>
                                </div>
                              </GlassCardContent>
                            </GlassCard>
                          ))}
                        </div>
                      </GlassCardContent>
                    </GlassCard>
                  )}

                  {/* Synonyms */}
                  {word.synonyms && word.synonyms.length > 0 && (
                    <GlassCard className="animate-slide-up" style={{ animationDelay: "200ms" }}>
                      <GlassCardContent className="p-6">
                        <h2 className="text-xl font-bold arabic-heading text-text-main mb-5 flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-success/15 flex items-center justify-center">
                            <svg className="h-5 w-5 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 116 0 3 3 0 01-6 0zm6 3a2 2 0 114 0 2 2 0 01-4 0z" />
                            </svg>
                          </div>
                          <div>
                            <h2 className="text-xl font-bold arabic-heading text-text-main">المترادفات</h2>
                            <p className="text-sm text-text-muted arabic-text">{word.synonyms.length} مترادف</p>
                          </div>
                        </h2>
                        
                        <div className="flex flex-wrap gap-2">
                          {word.synonyms.map((syn, i) => (
                            <span key={i} className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium bg-success/15 text-success border border-success/20">
                              {syn.pair.join("، ")}
                            </span>
                          ))}
                        </div>
                      </GlassCardContent>
                    </GlassCard>
                  )}

                  {/* Antonyms */}
                  {word.antonyms && word.antonyms.length > 0 && (
                    <GlassCard className="animate-slide-up" style={{ animationDelay: "300ms" }}>
                      <GlassCardContent className="p-6">
                        <h2 className="text-xl font-bold arabic-heading text-text-main mb-5 flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-error/15 flex items-center justify-center">
                            <svg className="h-5 w-5 text-error" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                          </div>
                          <div>
                            <h2 className="text-xl font-bold arabic-heading text-text-main">المتضادات</h2>
                            <p className="text-sm text-text-muted arabic-text">{word.antonyms.length} مضاد</p>
                          </div>
                        </h2>
                        
                        <div className="flex flex-wrap gap-2">
                          {word.antonyms.map((ant, i) => (
                            <span key={i} className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium bg-error/15 text-error border border-error/20">
                              {ant.pair.join("، ")}
                            </span>
                          ))}
                        </div>
                      </GlassCardContent>
                    </GlassCard>
                  )}

                  {/* Rhetoric */}
                  {word.rhetoric && word.rhetoric.length > 0 && (
                    <GlassCard className="animate-slide-up" style={{ animationDelay: "400ms" }}>
                      <GlassCardContent className="p-6">
                        <h2 className="text-xl font-bold arabic-heading text-text-main mb-5 flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center">
                            <Trophy className="h-5 w-5 text-accent" />
                          </div>
                          <div>
                            <h2 className="text-xl font-bold arabic-heading text-text-main">الإعجاز البلاغي</h2>
                            <p className="text-sm text-text-muted arabic-text">{word.rhetoric.length} فن بلاغي</p>
                          </div>
                        </h2>
                        
                        <div className="space-y-3">
                          {word.rhetoric.map((rhet, rIndex) => (
                            <GlassCard key={rhet.type} className="p-4">
                              <GlassCardContent className="p-4">
                                <div className="flex items-start gap-3">
                                  <span className="flex-shrink-0 w-8 h-8 rounded-xl bg-accent/15 flex items-center justify-center text-sm font-bold text-accent">
                                    {rIndex + 1}
                                  </span>
                                  <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                      <span className="px-2 py-1 bg-accent/15 text-accent rounded-full text-xs font-medium">{rhet.type}</span>
                                    </div>
                                    <p className="arabic-text text-text-main">{rhet.explanation}</p>
                                    <p className="text-sm text-text-muted arabic-text mt-1">الآية: {rhet.ayah}</p>
                                  </div>
                                </div>
                              </GlassCardContent>
                            </GlassCard>
                          ))}
                        </div>
                      </GlassCardContent>
                    </GlassCard>
                  )}

                  {/* Quran Verses */}
                  {word.verses && word.verses.length > 0 && (
                    <GlassCard className="animate-slide-up" style={{ animationDelay: "500ms" }}>
                      <GlassCardContent className="p-6">
                        <h2 className="text-xl font-bold arabic-heading text-text-main mb-5 flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-info/15 flex items-center justify-center">
                            <BookOpen className="h-5 w-5 text-info" />
                          </div>
                          <div>
                            <h2 className="text-xl font-bold arabic-heading text-text-main">الآيات القرآنية</h2>
                            <p className="text-sm text-text-muted arabic-text">{word.verses.length} آية</p>
                          </div>
                        </h2>
                        
                        <div className="space-y-3">
                          {word.verses.map((verse, vIndex) => (
                            <GlassCard key={`${verse.surah}-${verse.ayah}`} className="p-4">
                              <GlassCardContent className="p-4">
                                <div className="flex items-start justify-between gap-3">
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap mb-2">
                                      <span className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium arabic-text">
                                        سورة {pdfContent.meta.surahs.find(s => s.number === verse.surah)?.name} ({verse.surah})
                                      </span>
                                      <span className="px-2 py-1 bg-accent/10 text-accent rounded-full text-xs font-mono">
                                        الآية {verse.ayah}
                                      </span>
                                    </div>
                                    <p className="arabic-text quran-text text-text-main">{verse.text}</p>
                                  </div>
                                  <div className="flex items-center gap-2 flex-shrink-0">
                                    <button className="btn-icon glass text-text-muted hover:text-primary hover:glass-strong" aria-label="نسخ الآية">
                                      <Copy className="h-4 w-4" />
                                    </button>
                                    <button className="btn-icon glass text-text-muted hover:text-primary hover:glass-strong" aria-label="مشاركة الآية">
                                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.488 9 12c0-.488-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-8.758 0l6.632 3.316m0 0a3 3 0 105.196 0l6.632 3.316m-8.758 0l-6.632 3.316m0 0a3 3 0 10-5.196 0" />
                                      </svg>
                                    </button>
                                  </div>
                                </div>
                              </GlassCardContent>
                            </GlassCard>
                          ))}
                        </div>
                      </GlassCardContent>
                    </GlassCard>
                  )}
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-1">
                  <div className="sticky top-24 space-y-6">
                    {/* Quick Info Card */}
                    <GlassCard className="animate-slide-in-left">
                      <GlassCardContent className="p-5">
                        <h3 className="text-lg font-bold arabic-heading text-text-main mb-4 flex items-center gap-2">
                          <span className="w-8 h-8 rounded-xl bg-primary/15 flex items-center justify-center">
                            <Tag className="h-4 w-4 text-primary" />
                          </span>
                          معلومة سريعة
                        </h3>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-3 glass-subtle rounded-xl">
                            <span className="text-sm text-text-muted arabic-text">الكلمة</span>
                            <span className="font-semibold arabic-text text-text-main">{word.word}</span>
                          </div>
                          <div className="flex items-center justify-between p-3 glass-subtle rounded-xl">
                            <span className="text-sm text-text-muted arabic-text">الجذر</span>
                            <span className="font-mono font-semibold text-accent">{word.root}</span>
                          </div>
                          <div className="flex items-center justify-between p-3 glass-subtle rounded-xl">
                            <span className="text-sm text-text-muted arabic-text">السورة</span>
                            <span className="font-semibold arabic-text text-text-main">{surah?.name} ({word.surah})</span>
                          </div>
                          <div className="flex items-center justify-between p-3 glass-subtle rounded-xl">
                            <span className="text-sm text-text-muted arabic-text">الآية</span>
                            <span className="font-mono font-semibold text-primary">{word.ayah}</span>
                          </div>
                        </div>
                      </GlassCardContent>
                    </GlassCard>

                    {/* Quick Stats */}
                    <GlassCard className="animate-slide-in-left" style={{ animationDelay: "100ms" }}>
                      <GlassCardContent className="p-5">
                        <h3 className="text-lg font-bold arabic-heading text-text-main mb-4 flex items-center gap-2">
                          <span className="w-8 h-8 rounded-xl bg-accent/15 flex items-center justify-center">
                            <Sparkles className="h-4 w-4 text-accent" />
                          </span>
                          إحصائيات سريعة
                        </h3>
                        <div className="grid grid-cols-2 gap-3">
                          <StatMini label="المعاني" value={word.meanings.length} color="primary" icon={BookOpen} />
                          <StatMini label="المشتقات" value={word.derivations?.length || 0} color="accent" icon={Zap} />
                          <StatMini label="المترادفات" value={word.synonyms?.length || 0} color="success" icon={Tag} />
                          <StatMini label="المتضادات" value={word.antonyms?.length || 0} color="error" icon={Tag} />
                          <StatMini label="البلاغيات" value={word.rhetoric?.length || 0} color="accent" icon={Trophy} />
                          <StatMini label="الآيات" value={word.verses?.length || 0} color="info" icon={BookOpen} />
                        </div>
                      </GlassCardContent>
                    </GlassCard>

                    {/* Actions */}
                    <GlassCard className="animate-slide-in-left" style={{ animationDelay: "200ms" }}>
                      <GlassCardContent className="p-5">
                        <h3 className="text-lg font-bold arabic-heading text-text-main mb-4">إجراءات</h3>
                        <div className="space-y-2">
                          <GlassButton variant="primary" fullWidth iconRight={<ExternalLink className="h-4 w-4" />}>
                            عرض في البحث
                          </GlassButton>
                          <GlassButton variant="ghost" fullWidth iconRight={<Copy className="h-4 w-4" />}>
                            نسخ الكلمة
                          </GlassButton>
                          <GlassButton variant="ghost" fullWidth iconRight={<Heart className="h-4 w-4" />}>
                            إضافة للمفضلة
                          </GlassButton>
                          <GlassButton variant="ghost" fullWidth iconRight={<ExternalLink className="h-4 w-4" />}>
                            فتح في مصحف مدرستي
                          </GlassButton>
                        </div>
                      </GlassCardContent>
                    </GlassCard>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default function WordDetailPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-bg-main">
      <div className="glass-card p-8 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent mx-auto mb-4"></div>
        <p className="text-text-muted arabic-text">جاري تحميل الكلمة...</p>
      </div>
    </div>}>
      <WordDetailPageContent />
    </Suspense>
  );
}

const statColors = {
  primary: "bg-primary/15 text-primary border-primary/20",
  accent: "bg-accent/15 text-accent border-accent/20",
  success: "bg-success/15 text-success border-success/20",
  error: "bg-error/15 text-error border-error/20",
  info: "bg-info/15 text-info border-info/20",
  warning: "bg-warning/15 text-warning border-warning/20",
} as const;

type StatColor = keyof typeof statColors;

function StatMini({ label, value, color, icon: Icon }: { label: string; value: number; color: StatColor; icon: React.ComponentType<{ className?: string }> }) {
  return (
    <div className={`flex items-center gap-3 p-3 glass-subtle rounded-xl ${statColors[color] || statColors.primary}`}>
      <Icon className="h-5 w-5 flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-xs text-text-muted arabic-text">{label}</p>
        <p className="font-bold text-sm arabic-heading">{value}</p>
      </div>
    </div>
  );
}