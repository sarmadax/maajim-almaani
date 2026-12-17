"use client";

import { useState, useMemo } from "react";
import { clsx } from "clsx";
import { Search, GraduationCap, Award, BookOpen, Heart, Share2, ExternalLink } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GlassCard, GlassCardContent } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";
import { SearchBox } from "@/components/ui/SearchBox";
import { pdfContent } from "@/data/pdf-content";

const students = pdfContent.meta.team.students;
const teachers = pdfContent.meta.team.teachers;
const supervisor = pdfContent.meta.team.supervisor;

interface TeamMember {
  name: string;
  role: "student" | "teacher" | "supervisor";
  surahs: number[];
  description: string;
}

const allMembers = [
  ...teachers.map((name: string) => ({
    name,
    role: "teacher" as const,
    surahs: pdfContent.meta.surahs.map(s => s.number),
    description: "معلمة في مبادرة آية وحياة - مشرفة على إعداد المعجم والمحتوى التعليمي",
  })),
  ...students.map((name: string) => ({
    name,
    role: "student" as const,
    surahs: pdfContent.meta.surahs.map(s => s.number),
    description: "طالبة مشاركة في مبادرة آية وحياة - الصف الأول الثانوي / الشعبة 4",
  })),
  {
    name: supervisor,
    role: "supervisor" as const,
    surahs: pdfContent.meta.surahs.map(s => s.number),
    description: "مديرة المدرسة - مشرفة عامة على مبادرة آية وحياة",
  }
];

export default function StudentPage() {
  const [query, setQuery] = useState("");
  const [filterRole, setFilterRole] = useState<"all" | "student" | "teacher" | "supervisor">("all");
  const [sortBy, setSortBy] = useState<"name" | "role">("role");

  const filteredMembers = useMemo(() => {
    let filtered = allMembers;
    
    if (query.trim()) {
      const lower = query.toLowerCase();
      filtered = filtered.filter(m => 
        m.name.toLowerCase().includes(lower) ||
        m.role.toLowerCase().includes(lower) ||
        m.description.toLowerCase().includes(lower)
      );
    }
    
    if (filterRole !== "all") {
      filtered = filtered.filter(m => m.role === filterRole);
    }
    
    if (sortBy === "name") {
      filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name, "ar"));
    } else {
      const roleOrder = { supervisor: 0, teacher: 1, student: 2 };
      filtered = [...filtered].sort((a, b) => roleOrder[a.role] - roleOrder[b.role]);
    }
    
    return filtered;
  }, [query, filterRole, sortBy]);

  const roleLabels = {
    all: "الكل",
    student: "الطالبات",
    teacher: "المعلمات",
    supervisor: "الإشراف",
  };

  const roleIcons = {
    student: GraduationCap,
    teacher: Award,
    supervisor: Heart,
  } as const;

  const roleColors = {
    student: "bg-success/15 text-success border-success/20",
    teacher: "bg-info/15 text-info border-info/20",
    supervisor: "bg-warning/15 text-warning border-warning/20",
  };

  const roleLabelsAr = {
    student: "طالبة",
    teacher: "معلمة",
    supervisor: "مشرفة",
  };

  return (
    <div className="min-h-screen flex flex-col bg-bg-main">
      <Header />
      
      <main className="flex-1">
        {/* Page Header */}
        <section className="py-12 md:py-16 bg-gradient-to-b from-bg-surface/50 to-transparent">
          <div className="container-main">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 glass-subtle rounded-full mb-6 animate-fade-in">
                <GraduationCap className="h-4 w-4 text-success" />
                <span className="px-2 py-0.5 text-xs rounded-full bg-success/15 text-success font-medium arabic-text">
                  فريق مبادرة "آية وحياة"
                </span>
                <span className="text-sm text-text-muted arabic-text">التعليم الثانوي – نظام المسارات – السنة الأولى المشتركة</span>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold arabic-heading text-text-main mb-4 animate-slide-up">
                فريق العمل
                <br />
                <span className="text-accent">الطلاب والمعلمات والمشرفات</span>
              </h1>
              <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto arabic-text leading-relaxed animate-slide-up" style={{ animationDelay: "100ms" }}>
                {allMembers.length} عضواً في فريق مبادرة "آية وحياة" - معلمات، طالبات، وإشراف مدرسي
              </p>
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="py-6 bg-bg-surface/30">
          <div className="container-main">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatCard 
                icon={Award} 
                value={teachers.length} 
                label="المعلمات" 
                color="info"
                delay={0}
              />
              <StatCard 
                icon={GraduationCap} 
                value={students.length} 
                label="الطالبات" 
                color="success"
                delay={100}
              />
              <StatCard 
                icon={Heart} 
                value={1} 
                label="مشرفة" 
                color="warning"
                delay={200}
              />
              <StatCard 
                icon={BookOpen} 
                value={pdfContent.meta.surahs.length} 
                label="السور المقررة" 
                color="primary"
                delay={300}
              />
            </div>
          </div>
        </section>

        {/* Filters & Search */}
        <section className="py-8">
          <div className="container-main">
            <div className="max-w-5xl mx-auto">
              {/* Search & Filters */}
              <GlassCard className="mb-6 animate-fade-in">
                <GlassCardContent className="p-5">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                      <SearchBox
                        placeholder="ابحث بالاسم، الدور، أو الوصف..."
                        onSearch={setQuery}
                        autoFocus
                      />
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium text-text-muted">تصفية:</label>
                        <select 
                          value={filterRole} 
                          onChange={(e) => setFilterRole(e.target.value as "all" | "student" | "teacher" | "supervisor")}
                          className="input-glass py-2 px-3 text-sm min-w-[150px]"
                        >
                          <option value="all">الكل</option>
                          <option value="student">الطالبات</option>
                          <option value="teacher">المعلمات</option>
                          <option value="supervisor">الإشراف</option>
                        </select>
                      </div>
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-medium text-text-muted">ترتيب:</label>
                        <select 
                          value={sortBy} 
                          onChange={(e) => setSortBy(e.target.value as "name" | "role")}
                          className="input-glass py-2 px-3 text-sm min-w-[150px]"
                        >
                          <option value="role">حسب الدور</option>
                          <option value="name">أبجدياً</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </GlassCardContent>
              </GlassCard>

              {/* Results Stats */}
              <div className="flex items-center justify-between text-sm text-text-muted mb-6 animate-fade-in">
                <span>إجمالي: <span className="font-medium text-text-main">{allMembers.length}</span> • مفلترة: <span className="font-medium text-text-main">{filteredMembers.length}</span></span>
                <div className="flex items-center gap-2">
                  <span className="text-text-muted">ترتيب:</span>
                  <select 
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value as "name" | "role")}
                    className="input-glass py-1.5 px-3 text-sm min-w-[130px]"
                  >
                    <option value="role">حسب الدور</option>
                    <option value="name">أبجدياً</option>
                  </select>
                </div>
              </div>

              {/* Team Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filteredMembers.map((member, index) => (
                  <MemberCard 
                    key={member.name} 
                    member={member} 
                    index={index}
                  />
                ))}
                
                {filteredMembers.length === 0 && (
                  <div className="col-span-full">
                    <GlassCard className="text-center py-12">
                      <GlassCardContent>
                        <GraduationCap className="h-16 w-16 mx-auto mb-4 text-text-muted opacity-30" />
                        <h3 className="text-xl font-bold arabic-heading text-text-main mb-2">
                          لا توجد نتائج
                        </h3>
                        <p className="text-text-muted arabic-text">
                          جرب تعديل البحث أو الفلاتر
                        </p>
                      </GlassCardContent>
                    </GlassCard>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Initiative Info */}
        <section className="py-12 bg-gradient-to-r from-primary/5 to-accent/5">
          <div className="container-main">
            <GlassCard className="max-w-4xl mx-auto">
              <GlassCardContent className="p-8 md:p-10 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 glass-subtle rounded-full mb-6 mx-auto">
                  <Heart className="h-4 w-4 text-warning" />
                  <span className="px-2 py-0.5 text-xs rounded-full bg-warning/15 text-warning font-medium arabic-text">
                    مبادرة "آية وحياة"
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold arabic-heading text-text-main mb-4">
                  عن المبادرة
                </h2>
                <p className="text-text-muted arabic-text leading-relaxed max-w-2xl mx-auto mb-6">
                  {pdfContent.meta.description}
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <GlassButton variant="primary" size="lg" iconRight={<ExternalLink className="h-5 w-5" />}>
                    استعرض المعجم
                  </GlassButton>
                  <GlassButton variant="secondary" size="lg" iconRight={<BookOpen className="h-5 w-5" />}>
                    المكتبة الصوتية
                  </GlassButton>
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

function StatCard({ icon: Icon, value, label, color, delay }: { icon: React.ComponentType<{ className?: string }>; value: number; label: string; color: "primary" | "success" | "warning" | "info"; delay: number }) {
  const colors = {
    primary: "bg-primary/15 text-primary border-primary/20",
    success: "bg-success/15 text-success border-success/20",
    warning: "bg-warning/15 text-warning border-warning/20",
    info: "bg-info/15 text-info border-info/20",
  };

  return (
    <GlassCard className="text-center animate-fade-in" style={{ animationDelay: `${delay}ms` }}>
      <GlassCardContent className="p-5">
        <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mx-auto mb-3 ${colors[color]}`}>
          <Icon className="h-6 w-6" />
        </div>
        <div className="text-3xl font-bold arabic-heading text-text-main">{value}</div>
        <div className="text-sm text-text-muted arabic-text">{label}</div>
      </GlassCardContent>
    </GlassCard>
  );
}

function MemberCard({ member, index }: { member: { name: string; role: "student" | "teacher" | "supervisor"; surahs: number[]; description: string }; index: number }) {
  const roleIcons = {
    student: GraduationCap,
    teacher: Award,
    supervisor: Heart,
  } as const;
  const RoleIcon = roleIcons[member.role];
  const roleColors = {
    student: "bg-success/15 text-success border-success/20",
    teacher: "bg-info/15 text-info border-info/20",
    supervisor: "bg-warning/15 text-warning border-warning/20",
  };
  const roleLabelsAr = {
    student: "طالبة",
    teacher: "معلمة",
    supervisor: "مشرفة",
  };

  return (
    <GlassCard className="stagger-item hover:glass-strong hover:-translate-y-1" style={{ animationDelay: `${(index + 1) * 80}ms` }}>
      <GlassCardContent className="p-5">
        <div className="flex items-start gap-4">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${roleColors[member.role]}`}>
            <RoleIcon className="h-7 w-7" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-2">
              <h3 className="text-lg font-bold arabic-heading text-text-main">{member.name}</h3>
              <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${roleColors[member.role]}`}>
                {roleLabelsAr[member.role]}
              </span>
            </div>
            <p className="text-sm text-text-muted arabic-text line-clamp-2">{member.description}</p>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {member.surahs.slice(0, 5).map((surahNum) => {
                const surah = pdfContent.meta.surahs.find(s => s.number === surahNum);
                return (
                  <span key={surahNum} className="px-2 py-0.5 text-xs rounded-full bg-primary/10 text-primary border border-primary/20 font-mono">
                    {surah?.name || surahNum}
                  </span>
                );
              })}
              {member.surahs.length > 5 && (
                <span className="px-2 py-0.5 text-xs rounded-full bg-bg-surface text-text-muted border border-border">
                  +{member.surahs.length - 5} أخرى
                </span>
              )}
            </div>
          </div>
        </div>
      </GlassCardContent>
    </GlassCard>
  );
}
