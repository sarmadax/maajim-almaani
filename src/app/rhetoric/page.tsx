"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { ChevronDown, BookOpen, Search, Copy, Trophy, Sparkles } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GlassCard, GlassCardContent } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";
import { SearchBox } from "@/components/ui/SearchBox";
import { pdfContent } from "@/data/pdf-content";

const rhetoricCategories = pdfContent.rhetoricCategories;

export default function RhetoricPage() {
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCategories = rhetoricCategories.filter(cat => 
    cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cat.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleCategory = (id: string) => {
    setExpandedCategories(prev => 
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  const isExpanded = (id: string) => expandedCategories.includes(id);

  return (
    <div className="min-h-screen flex flex-col bg-bg-main">
      <Header />
      
      <main className="flex-1">
        {/* Page Header */}
        <section className="py-12 md:py-16 bg-gradient-to-b from-bg-surface/50 to-transparent">
          <div className="container-main">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 glass-subtle rounded-full mb-6 animate-fade-in">
                <Trophy className="h-4 w-4 text-accent" />
                <span className="px-2 py-0.5 text-xs rounded-full bg-accent/15 text-accent font-medium arabic-text">
                  البلاغة والإعجاز البياني
                </span>
                <span className="text-sm text-text-muted arabic-text">{rhetoricCategories.length} فنون بلاغية</span>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold arabic-heading text-text-main mb-4 animate-slide-up">
                البلاغة والإعجاز البياني
                <br />
                <span className="text-accent">في القرآن الكريم</span>
              </h1>
              <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto arabic-text leading-relaxed animate-slide-up" style="animation-delay: 100ms;">
                استكشف الفنون البلاغية في القرآن الكريم مع الشرح والأمثلة من السور المقررة
              </p>
            </div>
          </div>
        </section>

        {/* Search */}
        <section className="py-8">
          <div className="container-main">
            <div className="max-w-4xl mx-auto">
              <GlassCard className="mb-8 animate-fade-in">
                <GlassCardContent className="p-5">
                  <SearchBox
                    placeholder="ابحث في الفنون البلاغية (تشبيه، استعارة، كناية، طباق، مقابلة، إلخ)..."
                    value={searchQuery}
                    onChange={setSearchQuery}
                    autoFocus
                    suggestions={[]}
                  />
                </GlassCardContent>
              </GlassCard>

              {/* Categories */}
              <div className="space-y-5">
                {filteredCategories.length === 0 ? (
                  <GlassCard className="text-center py-12 animate-fade-in">
                    <GlassCardContent>
                      <Trophy className="h-16 w-16 mx-auto mb-4 text-text-muted opacity-30" />
                      <h3 className="text-xl font-bold arabic-heading text-text-main mb-2">
                        لا توجد نتائج
                      </h3>
                      <p className="text-text-muted arabic-text">
                        جرب كلمات بحث أخرى
                      </p>
                    </GlassCardContent>
                  </GlassCard>
                ) : (
                  filteredCategories.map((category, index) => (
                    <RhetoricCategoryCard 
                      key={category.id} 
                      category={category} 
                      isExpanded={isExpanded(category.id)} 
                      onToggle={() => toggleCategory(category.id)}
                      index={index}
                    />
                  ))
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

function RhetoricCategoryCard({ 
  category, 
  isExpanded, 
  onToggle, 
  index 
}: { 
  category: { id: string; name: string; description: string; examples: any[] };
  isExpanded: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <GlassCard className="stagger-item overflow-hidden transition-all duration-300" style={{ animationDelay: `${(index + 1) * 80}ms` }}>
      <GlassCardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-accent/15 text-accent border border-accent/20">
                {category.name}
              </span>
            </div>
            <h3 className="text-xl font-bold arabic-heading text-text-main">{category.name}</h3>
          </div>

          <button
            onClick={onToggle}
            className={clsx(
              "btn-icon glass transition-transform duration-300",
              isExpanded && "rotate-180"
            )}
            aria-label={isExpanded ? "طي" : "توسيع"}
            aria-expanded={isExpanded}
          >
            <ChevronDown className="h-5 w-5 text-text-muted" />
          </button>
        </div>

        {/* Collapsible Content */}
        <div className={`overflow-hidden transition-all duration-300 ${isExpanded ? "max-h-200 opacity-100 mt-5 pt-5 border-t border-border" : "max-h-0 opacity-0"}`}>
          <div className="space-y-4">
            {/* Definition */}
            <div className="glass-subtle p-5 rounded-xl">
              <div className="flex items-center gap-3 mb-3">
                <Sparkles className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-text-muted uppercase tracking-wider">التعريف</span>
              </div>
              <p className="arabic-text text-text-main leading-relaxed">{category.description}</p>
            </div>

            {/* Examples */}
            {category.examples.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-text-muted uppercase tracking-wider">
                    الأمثلة من القرآن ({category.examples.length})
                  </span>
                </div>
                
                <div className="space-y-3">
                  {category.examples.map((example, exIndex) => (
                    <div 
                      key={`${category.id}-${exIndex}`}
                      className="glass-card p-4 hover:glass-strong transition-all cursor-pointer"
                    >
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-2">
                            {example.surah && (
                              <span className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium arabic-text">
                                {example.surah}
                              </span>
                            )}
                            {example.ayah && (
                              <span className="px-2 py-1 bg-accent/10 text-accent rounded-full text-xs font-mono">
                                {example.ayah}
                              </span>
                            )}
                          </div>
                          <p className="arabic-text quran-text text-text-main">{example.text}</p>
                        </div>
                        <button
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
                </div>
              </div>
            )}

            {/* Related Terms Placeholder */}
            <div className="pt-4 border-t border-border">
              <h4 className="text-sm font-medium text-text-muted mb-3">مصطلحات ذات صلة</h4>
              <div className="flex flex-wrap gap-2">
                {["التشبيه", "الاستعارة", "الكناية", "الطباق", "المقابلة", "الالتفات"].map((term) => (
                  <GlassButton
                    key={term}
                    variant="ghost"
                    size="sm"
                    onClick={() => {}}
                  >
                    {term}
                  </GlassButton>
                ))}
              </div>
            </div>
          </div>
        </div>
      </GlassCardContent>
    </GlassCard>
  );
}
