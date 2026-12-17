"use client";

import { useState, useEffect } from "react";
import { clsx } from "clsx";
import { Search, Filter, X, ChevronDown, BookOpen, Zap, Headphones, Trophy } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GlassCard, GlassCardContent } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";
import { SearchBox } from "@/components/ui/SearchBox";
import { WordCard } from "@/components/ui/WordCard";

const searchTypes = [
  { value: "word", label: "كلمة", icon: BookOpen },
  { value: "root", label: "جذر", icon: Zap },
  { value: "ayah", label: "آية", icon: BookOpen },
  { value: "topic", label: "موضوع", icon: Trophy },
];

const mockResults = [
  {
    id: "1",
    word: "الرَّحْمَٰن",
    transliteration: "Ar-Raḥmān",
    root: "ر ح م",
    meanings: [
      { id: 1, meaning: "الرحمن: اسم من أسماء الله الحسنى، يدل على الرحمة الواسعة التي تشمل جميع الخلائق في الدنيا والآخرة" },
      { id: 2, meaning: "صفة الله تعالى التي وسعت رحمته كل شيء" },
    ],
    derivations: [
      { word: "رحمن", meaning: "اسم من أسماء الله", type: "اسم" },
      { word: "رحيم", meaning: "صفة رحمة خاصة بالمؤمنين", type: "صفة" },
      { word: "رحمة", meaning: "المعنى العام", type: "مصدر" },
    ],
    synonyms: ["الرحيم", "الودود", "الكريم"],
    antonyms: ["القاسي", "الجبار"],
    verses: [
      { surah: 1, ayah: 3, text: "الرَّحْمَٰنِ الرَّحِيمِ" },
      { surah: 55, ayah: 1, text: "الرَّحْمَٰنُ" },
    ],
  },
  {
    id: "2",
    word: "الْحَمْدُ",
    transliteration: "Al-ḥamdu",
    root: "ح م د",
    meanings: [
      { id: 1, meaning: "الحمد: الثناء على المحمود بصفاته اللازمة والمتعدية" },
      { id: 2, meaning: "الشكر بالقول على النعمة" },
    ],
    derivations: [
      { word: "حمد", meaning: "المصدر", type: "مصدر" },
      { word: "حامد", meaning: "صفة فاعل", type: "اسم فاعل" },
      { word: "محمود", meaning: "صفة مفعول", type: "اسم مفعول" },
    ],
    synonyms: ["الشكر", "الثناء", "المدح"],
    antonyms: ["الذم", "القذف"],
    verses: [
      { surah: 1, ayah: 2, text: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ" },
    ],
  },
  {
    id: "3",
    word: "رَبّ",
    transliteration: "Rabb",
    root: "ر ب ب",
    meanings: [
      { id: 1, meaning: "الرب: المالك المتصرف، أو المربي، ويطلق في اللغة على السيد، وعلى المتصرف للإصلاح" },
      { id: 2, meaning: "المالك للشيء الذي يملك حق التصرف فيه" },
    ],
    derivations: [
      { word: "رب", meaning: "المالك/السيد", type: "اسم" },
      { word: "ربوبية", meaning: "الصفة/المصدر", type: "مصدر" },
      { word: "مربوب", meaning: "المفعول", type: "اسم مفعول" },
    ],
    synonyms: ["المالك", "السيد", "المتصرف"],
    antonyms: ["المملوك", "العبد"],
    verses: [
      { surah: 1, ayah: 2, text: "رَبِّ الْعَالَمِينَ" },
      { surah: 1, ayah: 4, text: "مَالِكِ يَوْمِ الدِّينِ" },
    ],
  },
];

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [searchType, setSearchType] = useState("word");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

  const handleSearch = async (q: string) => {
    setQuery(q);
    if (!q.trim()) {
      setResults([]);
      return;
    }
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    const filtered = mockResults.filter(r => 
      r.word.includes(q) || 
      r.root.includes(q) ||
      r.meanings.some((m: any) => m.meaning.includes(q))
    );
    setResults(filtered);
    setLoading(false);
  };

  const handleResultClick = (result: any) => {
    console.log("Navigate to word detail:", result);
    // window.location.href = `/word/${result.id}`;
  };

  return (
    <div className="min-h-screen flex flex-col bg-bg-main">
      <Header />
      
      <main className="flex-1">
        {/* Page Header */}
        <section className="py-12 md:py-16 bg-bg-surface/50">
          <div className="container-main">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-3xl md:text-4xl font-bold arabic-heading text-text-main mb-4">
                البحث في المعجم
              </h1>
              <p className="text-text-muted arabic-text leading-relaxed">
                ابحث عن الكلمات، الجذور، الآيات، أو الموضوعات البلاغية في القرآن الكريم
              </p>
            </div>
          </div>
        </section>

        {/* Search Interface */}
        <section className="py-8">
          <div className="container-main">
            <div className="max-w-4xl mx-auto">
              {/* Search Box */}
              <GlassCard className="mb-6">
                <GlassCardContent className="p-6">
                  <SearchBox
                    placeholder="ابحث عن كلمة، جذر، آية، أو موضوع..."
                    onSearch={handleSearch}
                    loading={loading}
                    autoFocus
                    suggestions={[]}
                  />
                </GlassCardContent>
              </GlassCard>

              {/* Search Type Tabs */}
              <div className="flex flex-wrap gap-2 mb-6" role="tablist">
                {searchTypes.map((type) => (
                  <button
                    key={type.value}
                    onClick={() => setSearchType(type.value)}
                    className={clsx(
                      "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                      "flex items-center gap-2",
                      searchType === type.value
                        ? "glass text-text-main shadow-sm"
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
              <div className="flex items-center justify-between mb-6">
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
                        <span className="text-sm font-medium text-text-muted">النوع:</span>
                        <select className="input-glass py-2 px-3 text-sm min-w-[150px]">
                          <option value="all">الكل</option>
                          <option value="noun">أسماء</option>
                          <option value="verb">أفعال</option>
                          <option value="particle">حروف</option>
                        </select>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-text-muted">السورة:</span>
                        <select className="input-glass py-2 px-3 text-sm min-w-[150px]">
                          <option value="all">الكل</option>
                          <option value="1">الفاتحة</option>
                          <option value="10">يونس</option>
                          <option value="11">هود</option>
                          <option value="12">يوسف</option>
                          <option value="13">الرعد</option>
                          <option value="14">إبراهيم</option>
                          <option value="15">الحجر</option>
                          <option value="16">النحل</option>
                          <option value="17">الإسراء</option>
                        </select>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-text-muted">القسم:</span>
                        <select className="input-glass py-2 px-3 text-sm min-w-[150px]">
                          <option value="all">الكل</option>
                          <option value="meanings">المعاني</option>
                          <option value="derivations">المشتقات</option>
                          <option value="synonyms">المترادفات</option>
                          <option value="antonyms">المتضادات</option>
                          <option value="rhetoric">البلاغة</option>
                        </select>
                      </div>
                    </div>
                  </GlassCardContent>
                </GlassCard>
              )}

              {/* Results */}
              <div className="space-y-4">
                {loading ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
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
                  results.map((result) => (
                    <WordCard
                      key={result.id}
                      {...result}
                      onClick={() => handleResultClick(result)}
                      onBookmark={(word) => console.log("Bookmark:", word)}
                    />
                  ))
                ) : query ? (
                  <GlassCard className="text-center py-12">
                    <GlassCardContent>
                      <Search className="h-16 w-16 mx-auto mb-4 text-text-muted opacity-30" />
                      <h3 className="text-xl font-bold arabic-heading text-text-main mb-2">
                        لا توجد نتائج لـ "{query}"
                      </h3>
                      <p className="text-text-muted arabic-text mb-6">
                        جرب كلمات أخرى، أو تحقق من الإملاء، أو استخدم مصطلحات بديلة
                      </p>
                      <div className="flex flex-wrap justify-center gap-2">
                        {["كلمة", "جذر", "آية", "موضوع"].map((suggestion) => (
                          <GlassButton
                            key={suggestion}
                            variant="ghost"
                            size="sm"
                            onClick={() => handleSearch(suggestion)}
                          >
                            جرب: {suggestion}
                          </GlassButton>
                        ))}
                      </div>
                    </GlassCardContent>
                  </GlassCard>
                ) : (
                  <GlassCard className="text-center py-16">
                    <GlassCardContent>
                      <Search className="h-16 w-16 mx-auto mb-4 text-text-muted opacity-30" />
                      <h3 className="text-xl font-bold arabic-heading text-text-main mb-2">
                        ابدأ البحث
                      </h3>
                      <p className="text-text-muted arabic-text max-w-md mx-auto">
                        اكتب كلمة، جذراً، رقم آية، أو موضوعاً بلاغياً للبدء
                      </p>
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