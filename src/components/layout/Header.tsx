"use client";

import { useState } from "react";
import Link from "next/link";
import { clsx } from "clsx";
import { Menu, X, Search, Sun, Moon, BookOpen, Heart, History, User, ChevronDown } from "lucide-react";
import { GlassButton } from "@/components/ui/GlassButton";
import { SearchBox } from "@/components/ui/SearchBox";
import { useThemeStore } from "@/stores/themeStore";

const navigation = [
  { name: "الرئيسية", href: "/" },
  { name: "المعجم", href: "/search" },
  { name: "القرآن الكريم", href: "/quran" },
  { name: "البلاغة والإعجاز", href: "/rhetoric" },
  { name: "المكتبة الصوتية", href: "/audio-library" },
  { name: "المفضلة", href: "/favorites" },
];

const userMenuItems = [
  { name: "المفضلة", href: "/favorites", icon: Heart },
  { name: "سجل البحث", href: "/favorites?tab=history", icon: History },
  { name: "الإعدادات", href: "/settings", icon: User },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { theme, setTheme, resolvedTheme } = useThemeStore();

  const toggleTheme = () => {
    if (theme === "system") {
      setTheme(resolvedTheme === "dark" ? "light" : "dark");
    } else {
      setTheme(theme === "dark" ? "light" : "dark");
    }
  };

  return (
    <header className="sticky top-0 z-[var(--z-sticky)] glass border-b border-border">
      <div className="container-main">
        <div className="flex items-center justify-between h-16 md:h-20 gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0" aria-label="الرئيسية">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <div className="hidden sm:block">
              <h1 className="font-bold text-xl arabic-heading text-text-main">معجم المعاني</h1>
              <p className="text-xs text-text-muted arabic-text">والإعجاز البياني</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="التنقل الرئيسي">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="px-3 py-2 rounded-lg text-sm font-medium text-text-muted hover:text-text-main hover:bg-glass-bg transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Search Toggle */}
            <button
              onClick={() => setSearchOpen(true)}
              className="btn-icon glass text-text-muted hover:text-text-main hover:glass-strong hidden sm:flex"
              aria-label="بحث"
            >
              <Search className="h-5 w-5" />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="btn-icon glass text-text-muted hover:text-text-main hover:glass-strong"
              aria-label={resolvedTheme === "dark" ? "الوضع الفاتح" : "الوضع الداكن"}
            >
              {resolvedTheme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="btn-icon glass text-text-muted hover:text-text-main hover:glass-strong"
                aria-label="قائمة المستخدم"
                aria-expanded={userMenuOpen}
              >
                <User className="h-5 w-5" />
              </button>
              
              {userMenuOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
                  <div className="absolute left-0 top-full mt-2 glass-strong rounded-xl shadow-xl min-w-[200px] py-2 z-50 animate-scale-in">
                    {userMenuItems.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="flex items-center gap-3 px-4 py-2.5 text-text-main hover:bg-glass-bg-hover transition-colors"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <item.icon className="h-5 w-5 text-text-muted" />
                        <span className="arabic-text">{item.name}</span>
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="btn-icon glass text-text-muted hover:text-text-main hover:glass-strong md:hidden"
              aria-label={mobileMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden animate-slide-down border-t border-border">
            <div className="py-4 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block px-4 py-3 rounded-lg text-text-main hover:bg-glass-bg transition-colors arabic-text"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-border">
                <GlassButton variant="ghost" fullWidth onClick={() => setSearchOpen(true)}>
                  <Search className="h-4 w-4 ml-2" />
                  بحث في المعجم
                </GlassButton>
              </div>
            </div>
          </div>
        )}

        {/* Search Modal */}
        {searchOpen && (
          <div className="fixed inset-0 z-[var(--z-modal)] flex items-start justify-center pt-20 animate-fade-in">
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setSearchOpen(false)} />
            <div className="glass-strong w-full max-w-2xl mx-4 rounded-2xl shadow-xl animate-scale-in overflow-hidden">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h2 className="text-lg font-bold arabic-heading">البحث في المعجم</h2>
                <button
                  onClick={() => setSearchOpen(false)}
                  className="btn-icon glass text-text-muted hover:text-text-main hover:glass-strong"
                  aria-label="إغلاق البحث"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-4">
                <SearchBox
                  placeholder="ابحث عن كلمة، جذر، آية، أو موضوع..."
                  autoFocus
                  onSearch={(query) => {
                    if (query.trim()) {
                      setSearchOpen(false);
                      // Navigate to search results page
                      window.location.href = `/search?q=${encodeURIComponent(query)}`;
                    }
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}