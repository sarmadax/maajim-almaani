"use client";

import Link from "next/link";
import { clsx } from "clsx";
import { BookOpen, Heart, ExternalLink, Mail, Moon, Sun, MessageSquare, Send } from "lucide-react";
import { GlassButton } from "@/components/ui/GlassButton";
import { useThemeStore } from "@/stores/themeStore";

const footerLinks = {
  التنقل: [
    { name: "الرئيسية", href: "/" },
    { name: "المعجم", href: "/search" },
    { name: "القرآن الكريم", href: "/quran" },
    { name: "البلاغة والإعجاز", href: "/rhetoric" },
    { name: "المكتبة الصوتية", href: "/audio-library" },
  ],
  المعجم: [
    { name: "بحث بالكلمة", href: "/search?type=word" },
    { name: "بحث بالجذر", href: "/search?type=root" },
    { name: "المشتركات اللغوية", href: "/derivations" },
    { name: "المترادفات والأضداد", href: "/synonyms-antonyms" },
    { name: "البلاغة والإعجاز", href: "/rhetoric" },
  ],
  المشروع: [
    { name: "عن المشروع", href: "/about" },
    { name: "فريق العمل", href: "/about#team" },
    { name: "المنهجية والمصادر", href: "/about#sources" },
    { name: "سياسة الخصوصية", href: "/privacy" },
    { name: "التواصل", href: "/contact" },
  ],
  التواصل: [
    { name: "البريد الإلكتروني", href: "mailto:info@maajim-almaani.com", icon: Mail },
    { name: "GitHub", href: "https://github.com/maajim-almaani", icon: ExternalLink, external: true },
    { name: "تويتر", href: "https://twitter.com/maajim_almaani", icon: MessageSquare, external: true },
  ],
};

const teamMembers = {
  المعلمات: [
    "أ. منى الزلفي",
    "أ. عزيزة السفيني",
    "أ. فاطمة الطلحي",
    "أ. ريم القرشي",
    "أ. عبير الشمري",
  ],
  الطالبات: [
    "سدرة طارق القرشي",
    "سما طلال القرشي",
    "ميار منصور عمار",
    "أحلام وضاح مرشد",
    "فجر فايز السفيني",
    "رفاء القرشي",
    "ريماس أحمد خان",
    "ديمة الحارثي",
    "غادة عبدالله القرشي",
    "غادة عبد الرحمن العتيبي",
    "هديل محسن الرحماني",
    "عفاف الصوفي",
    "سامية الواصل",
    "ماري القرشي",
  ],
  الإشراف: [
    "مديرة المدرسة: أ. آمال العربود",
  ],
};

export function Footer() {
  const { theme, setTheme, resolvedTheme } = useThemeStore();

  const toggleTheme = () => {
    if (theme === "system") {
      setTheme(resolvedTheme === "dark" ? "light" : "dark");
    } else {
      setTheme(theme === "dark" ? "light" : "dark");
    }
  };

  return (
    <footer className="glass border-t border-border">
      <div className="container-main">
        <div className="py-12 md:py-16">
          {/* Main Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center gap-3 mb-6" aria-label="الرئيسية">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <BookOpen className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <h2 className="font-bold text-xl arabic-heading text-text-main">معجم المعاني</h2>
                  <p className="text-sm text-text-muted arabic-text">والإعجاز البياني</p>
                </div>
              </Link>
              
              <p className="text-text-muted arabic-text leading-relaxed mb-6 max-w-xs">
                منصة معرفية وتعليمية متخصصة في اللغة العربية، مع التركيز على معاني الكلمات، 
                الدلالات اللغوية، البلاغة، والإعجاز البياني في القرآن الكريم.
              </p>

              {/* Social Links */}
              <div className="flex items-center gap-3">
                {footerLinks.التواصل.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="btn-icon glass text-text-muted hover:text-primary hover:glass-strong"
                    aria-label={item.name}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                  >
                    <item.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <nav aria-label="روابط التنقل">
              <h3 className="font-semibold text-text-main mb-4 arabic-heading">التنقل</h3>
              <ul className="space-y-2">
                {footerLinks.التنقل.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-text-muted hover:text-primary transition-colors arabic-text"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Dictionary */}
            <nav aria-label="روابط المعجم">
              <h3 className="font-semibold text-text-main mb-4 arabic-heading">المعجم</h3>
              <ul className="space-y-2">
                {footerLinks.المعجم.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-text-muted hover:text-primary transition-colors arabic-text"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Project */}
            <nav aria-label="روابط المشروع">
              <h3 className="font-semibold text-text-main mb-4 arabic-heading">المشروع</h3>
              <ul className="space-y-2">
                {footerLinks.المشروع.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-text-muted hover:text-primary transition-colors arabic-text"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Team Section */}
          <div className="border-t border-border pt-8 mb-8">
            <h3 className="font-semibold text-text-main mb-6 arabic-heading text-center md:text-right">
              فريق مبادرة "آية وحياة"
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {Object.entries(teamMembers).map(([category, members]) => (
                <div key={category}>
                  <h4 className="font-medium text-text-main mb-3 arabic-heading">{category}</h4>
                  <ul className="space-y-1.5">
                    {members.map((member) => (
                      <li key={member} className="text-sm text-text-muted arabic-text">
                        {member}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Sources */}
          <div className="border-t border-border pt-8 mb-8">
            <h3 className="font-semibold text-text-main mb-4 arabic-heading text-center md:text-right">
              المصادر والمراجع
            </h3>
            <div className="prose prose-invert max-w-none text-text-muted arabic-text text-sm">
              <ul className="space-y-1 list-disc list-inside">
                <li>القرآن الكريم</li>
                <li>الدراسات الإسلامية – القرآن الكريم وتفسيره – التعليم الثانوي، نظام المسارات، السنة الأولى المشتركة</li>
                <li>التفسير الميسر، مجمع الملك فهد لطباعة المصحف الشريف، 1432هـ/2011م</li>
                <li>جامع البيان عن تأويل آي القرآن (تفسير الطبري)، تحقيق د. عبد الله بن عبد المحسن التركي، دار هجر</li>
                <li>تفسير السعدي</li>
                <li>تفسير ابن عثيمين</li>
                <li>منصة عين الإثرائية</li>
                <li>مصحف مدرستي</li>
                <li>برنامج آيات</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-border">
          <div className="flex items-center gap-4 flex-wrap">
            <p className="text-sm text-text-muted arabic-text">
              © 2026 معجم المعاني والإعجاز البياني. جميع الحقوق محفوظة.
            </p>
            
            <div className="flex items-center gap-2">
              <span className="text-xs text-text-muted">الوضع:</span>
              <button
                onClick={toggleTheme}
                className="btn-icon glass text-text-muted hover:text-text-main hover:glass-strong"
                aria-label={resolvedTheme === "dark" ? "الوضع الفاتح" : "الوضع الداكن"}
              >
                {resolvedTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4 flex-wrap">
            <Link href="/privacy" className="text-xs text-text-muted hover:text-primary transition-colors arabic-text">
              سياسة الخصوصية
            </Link>
            <Link href="/terms" className="text-xs text-text-muted hover:text-primary transition-colors arabic-text">
              شروط الاستخدام
            </Link>
            <Link href="/contact" className="text-xs text-text-muted hover:text-primary transition-colors arabic-text">
              تواصل معنا
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}