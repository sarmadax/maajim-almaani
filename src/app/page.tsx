"use client";

import Link from "next/link";
import { clsx } from "clsx";
import { BookOpen, Search, Zap, Headphones, Heart, ArrowLeft, BookMarked, Trophy } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GlassCard, GlassCardContent } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";
import { SearchBox } from "@/components/ui/SearchBox";
import { LessonCard } from "@/components/ui/LessonCard";

const features = [
  {
    icon: BookOpen,
    title: "معجم شامل",
    description: "معاني الكلمات، المشتقات، المترادفات، والأضداد مع عرض منسق وسهل القراءة",
    href: "/search",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Zap,
    title: "الإعجاز البياني",
    description: "أقسام البلاغة: التشبيه، الاستعارة، الكناية، الطباق، المقابلة مع أمثلة قرآنية",
    href: "/rhetoric",
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    icon: BookMarked,
    title: "القرآن الكريم",
    description: "تصفح السور والآيات مع التفسير، الإعراب، وربط الكلمات بالمعجم",
    href: "/quran",
    color: "text-success",
    bg: "bg-success/10",
  },
  {
    icon: Headphones,
    title: "المكتبة الصوتية",
    description: "دروس تلاوة وتفسير منظمة حسب السور مع مشغل صوتي متطور",
    href: "/audio-library",
    color: "text-warning",
    bg: "bg-warning/10",
  },
];

const stats = [
  { value: "114", label: "سورة قرآنية" },
  { value: "22", label: "درساً صوتياً" },
  { value: "8", label: "سور مقررة" },
  { value: "5", label: "أقسام بلاغية" },
];

const recentLessons = [
  {
    id: "1",
    surah: 1,
    surahName: "الفاتحة",
    ayahRange: { from: 1, to: 7 },
    title: "تفسير سورة الفاتحة",
    youtubeUrl: "https://youtu.be/AHWFRTzXfG4",
    youtubeId: "AHWFRTzXfG4",
    duration: "15:30",
    type: "tafsir" as const,
    teacher: "أ. منى الزلفي",
  },
  {
    id: "2",
    surah: 10,
    surahName: "يونس",
    ayahRange: { from: 3, to: 10 },
    title: "تفسير سورة يونس (3-10)",
    youtubeUrl: "https://www.youtube.com/watch?v=PfYVOlTpLmw",
    youtubeId: "PfYVOlTpLmw",
    duration: "22:15",
    type: "tafsir" as const,
    teacher: "أ. فاطمة الطلحي",
  },
  {
    id: "3",
    surah: 11,
    surahName: "هود",
    ayahRange: { from: 96, to: 108 },
    title: "تفسير سورة هود (96-108)",
    youtubeUrl: "https://youtu.be/IIdfo3Hxtts",
    youtubeId: "IIdfo3Hxtts",
    duration: "18:45",
    type: "tafsir" as const,
    teacher: "أ. ريم القرشي",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-bg-main">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-16 md:py-24 lg:py-32">
          <div className="container-main">
            <div className="max-w-4xl mx-auto text-center">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-6 animate-fade-in">
                <span className="px-2 py-0.5 text-xs rounded-full bg-primary/10 text-primary font-medium arabic-text">
                  مبادرة "آية وحياة"
                </span>
                <span className="text-sm text-text-muted arabic-text">التعليم الثانوي – نظام المسارات – السنة الأولى المشتركة</span>
              </div>

              {/* Main Title */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold arabic-heading text-text-main mb-6 animate-slide-up">
                معجم المعاني
                <br />
                <span className="text-accent">والإعجاز البياني</span>
              </h1>

              {/* Subtitle */}
              <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto mb-10 animate-slide-up arabic-text leading-relaxed">
                منصة معرفية وتعليمية متخصصة في اللغة العربية، مع التركيز على معاني الكلمات، 
                الدلالات اللغوية، البلاغة، والإعجاز البياني في القرآن الكريم.
              </p>

              {/* Search Box */}
              <div className="max-w-xl mx-auto mb-12 animate-slide-up">
                <SearchBox
                  placeholder="ابحث عن كلمة، جذر، آية، أو موضوع..."
                  autoFocus
                  onSearch={(query) => {
                    if (query.trim()) {
                      window.location.href = `/search?q=${encodeURIComponent(query)}`;
                    }
                  }}
                />
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up">
                <Link href="/search">
                  <GlassButton variant="primary" size="lg" iconRight={<ArrowLeft className="h-5 w-5" />}>
                    ابدأ البحث الآن
                  </GlassButton>
                </Link>
                <Link href="/audio-library">
                  <GlassButton variant="secondary" size="lg" iconRight={<ArrowLeft className="h-5 w-5" />}>
                    استمع للدروس
                  </GlassButton>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 bg-bg-surface/50">
          <div className="container-main">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {stats.map((stat, index) => (
                <GlassCard
                  key={stat.label}
                  className="text-center stagger-item"
                  style={{ animationDelay: `${(index + 1) * 100}ms` }}
                >
                  <div className="text-3xl md:text-4xl font-bold arabic-heading text-primary mb-1">{stat.value}</div>
                  <div className="text-sm text-text-muted arabic-text">{stat.label}</div>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 md:py-24">
          <div className="container-main">
            <div className="text-center mb-12 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-bold arabic-heading text-text-main mb-4">
                مميزات المنصة
              </h2>
              <p className="text-text-muted max-w-2xl mx-auto arabic-text">
                أدوات متكاملة لفهم اللغة العربية والإعجاز البياني في القرآن الكريم
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <Link key={feature.title} href={feature.href}>
                  <GlassCard className="h-full stagger-item hover:glass-strong hover:-translate-y-1" style={{ animationDelay: `${(index + 1) * 100}ms` }}>
                    <GlassCardContent>
                      <div className={clsx("w-14 h-14 rounded-xl flex items-center justify-center mb-4", feature.bg)}>
                        <feature.icon className="h-7 w-7" />
                      </div>
                      <h3 className="text-xl font-bold arabic-heading text-text-main mb-2">{feature.title}</h3>
                      <p className="text-text-muted arabic-text leading-relaxed">{feature.description}</p>
                    </GlassCardContent>
                  </GlassCard>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Recent Lessons */}
        <section className="py-16 bg-bg-surface/50">
          <div className="container-main">
            <div className="flex items-center justify-between mb-8 animate-fade-in">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold arabic-heading text-text-main">
                  أحدث الدروس الصوتية
                </h2>
                <p className="text-text-muted arabic-text">دروس تلاوة وتفسير للسور المقررة</p>
              </div>
              <Link href="/audio-library">
                <GlassButton variant="ghost" iconRight={<ArrowLeft className="h-4 w-4" />}>
                  عرض جميع الدروس
                </GlassButton>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentLessons.map((lesson, index) => (
                <LessonCard
                  key={lesson.id}
                  {...lesson}
                  compact
                  onPlay={(lesson) => console.log("Play lesson:", lesson)}
                  onBookmark={(id) => console.log("Bookmark:", id)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Quran Surahs Quick Access */}
        <section className="py-16">
          <div className="container-main">
            <div className="text-center mb-12 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-bold arabic-heading text-text-main mb-4">
                السور المقررة
              </h2>
              <p className="text-text-muted max-w-2xl mx-auto arabic-text">
                تصفح السور المقررة في المنهج مع المعاني والبلاغة والدروس الصوتية
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
              {[
                { number: 1, name: "الفاتحة", ayahs: 7 },
                { number: 10, name: "يونس", ayahs: 109 },
                { number: 11, name: "هود", ayahs: 123 },
                { number: 12, name: "يوسف", ayahs: 111 },
                { number: 13, name: "الرعد", ayahs: 43 },
                { number: 14, name: "إبراهيم", ayahs: 52 },
                { number: 15, name: "الحجر", ayahs: 99 },
                { number: 16, name: "النحل", ayahs: 128 },
                { number: 17, name: "الإسراء", ayahs: 111 },
              ].map((surah, index) => (
                <Link key={surah.number} href={`/quran/${surah.number}`} className="group">
                  <GlassCard className="text-center hover:glass-strong hover:-translate-y-1 stagger-item" style={{ animationDelay: `${(index + 1) * 50}ms` }}>
                    <GlassCardContent>
                      <div className="w-14 h-14 mx-auto mb-3 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                        <span className="text-xl font-bold arabic-heading text-primary group-hover:text-white">{surah.number}</span>
                      </div>
                      <h3 className="font-bold arabic-heading text-text-main group-hover:text-primary transition-colors">{surah.name}</h3>
                      <p className="text-sm text-text-muted arabic-text">{surah.ayahs} آية</p>
                    </GlassCardContent>
                  </GlassCard>
                </Link>
              ))}
            </div>

            <div className="text-center mt-10 animate-fade-in">
              <Link href="/quran">
                <GlassButton variant="secondary" size="lg" iconRight={<ArrowLeft className="h-5 w-5" />}>
                  عرض جميع السور
                </GlassButton>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-bg-surface/50">
          <div className="container-main">
            <GlassCard className="max-w-3xl mx-auto text-center p-8 md:p-12">
              <GlassCardContent>
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-accent/10 flex items-center justify-center">
                  <Trophy className="h-8 w-8 text-accent" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold arabic-heading text-text-main mb-4">
                  جاهز للبدء؟
                </h2>
                <p className="text-text-muted mb-8 arabic-text max-w-xl mx-auto leading-relaxed">
                  ابدأ رحلتك في استكشاف معاني اللغة العربية والإعجاز البياني في القرآن الكريم.
                  منصة مصممة بعناية للطلاب والمعلمين والباحثين.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link href="/search">
                    <GlassButton variant="primary" size="lg" iconRight={<ArrowLeft className="h-5 w-5" />}>
                      ابدأ البحث مجاناً
                    </GlassButton>
                  </Link>
                  <Link href="/about">
                    <GlassButton variant="ghost" size="lg" iconRight={<ArrowLeft className="h-5 w-5" />}>
                      تعرف على المشروع
                    </GlassButton>
                  </Link>
                </div>
              </GlassCardContent>
            </GlassCard>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}