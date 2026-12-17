"use client";

import { useState } from "react";
import { forwardRef, HTMLAttributes } from "react";
import { clsx } from "clsx";
import { ChevronRight, ChevronDown, Search, Filter } from "lucide-react";
import { GlassButton } from "./GlassButton";

interface DerivationNode {
  id: string;
  word: string;
  meaning: string;
  type: "root" | "derivative" | "form";
  form?: string; // e.g., "فعل", "مفعول", "مفاعلة"
  children?: DerivationNode[];
  metadata?: Record<string, string>;
}

interface DerivationTreeProps extends HTMLAttributes<HTMLDivElement> {
  root: DerivationNode;
  searchQuery?: string;
  onNodeClick?: (node: DerivationNode) => void;
  showFilters?: boolean;
  compact?: boolean;
}

const FILTER_CATEGORIES = [
  { id: "all", label: "الكل", count: 0 },
  { id: "verbs", label: "أفعال", count: 0 },
  { id: "nouns", label: "أسماء", count: 0 },
  { id: "participles", label: "أسماء مفعولة/فاعلة", count: 0 },
];

export const DerivationTree = forwardRef<HTMLDivElement, DerivationTreeProps>(
  ({
    className,
    root,
    searchQuery = "",
    onNodeClick,
    showFilters = true,
    compact = false,
    children,
    ...props
  }, ref) => {
    const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set([root.id]));
    const [activeFilter, setActiveFilter] = useState("all");

    const toggleNode = (id: string) => {
      setExpandedNodes((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else {
          next.add(id);
        }
        return next;
      });
    };

    const isExpanded = (id: string) => expandedNodes.has(id);

    const filterNode = (node: DerivationNode): boolean => {
      if (activeFilter === "all") return true;
      if (searchQuery && !node.word.includes(searchQuery) && !node.meaning.includes(searchQuery)) {
        return false;
      }
      
      switch (activeFilter) {
        case "verbs":
          return node.type === "derivative" && ((node.form ?? "").includes("فعل") || (node.form ?? "").includes("مفاعلة"));
        case "nouns":
          return node.type === "derivative" && ((node.form ?? "").includes("اسم") || (node.form ?? "").includes("مصدر"));
        case "participles":
          return node.type === "derivative" && ((node.form ?? "").includes("مفعول") || (node.form ?? "").includes("فاعل"));
        default:
          return true;
      }
    };

    const countNodes = (node: DerivationNode): number => {
      let count = filterNode(node) ? 1 : 0;
      if (node.children) {
        count += node.children.reduce((sum, child) => sum + countNodes(child), 0);
      }
      return count;
    };

    const renderNode = (node: DerivationNode, depth: number = 0, isLast: boolean = true, prefix: string = ""): React.ReactNode => {
      if (!filterNode(node) && depth > 0) return null;

      const hasChildren = node.children && node.children.length > 0;
      const filteredChildren = node.children?.filter(filterNode) || [];
      const showChildren = hasChildren && isExpanded(node.id);

      return (
        <div key={node.id} className="relative">
          {/* Node */}
          <div
            className={clsx(
              "flex items-center gap-3 py-2 px-2 rounded-lg transition-colors",
              "hover:bg-glass-bg-hover",
              depth > 0 && "ml-8 border-r border-border/50",
              node.type === "root" && "bg-primary/5",
              depth === 0 && "mb-2"
            )}
            data-depth={depth}
            onClick={() => hasChildren && toggleNode(node.id)}
          >
            {/* Connection Line */}
            {depth > 0 && (
              <div className="absolute right-[-12px] top-0 bottom-0 w-0.5 bg-border/50" />
            )}
            
            {/* Expand/Collapse Icon */}
            {hasChildren && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleNode(node.id);
                }}
                className={clsx(
                  "flex-shrink-0 w-6 h-6 flex items-center justify-center rounded transition-transform",
                  isExpanded(node.id) ? "rotate-90" : ""
                )}
                aria-label={isExpanded(node.id) ? "طي" : "توسيع"}
                aria-expanded={isExpanded(node.id)}
              >
                <ChevronRight className="h-4 w-4 text-text-muted" />
              </button>
            )}

            {/* Node Content */}
            <div className="flex-1 min-w-0 text-right" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center gap-2 flex-wrap">
                <span className={clsx(
                  "font-medium arabic-text",
                  node.type === "root" && "text-primary text-lg",
                  node.type === "derivative" && "text-text-main",
                  node.type === "form" && "text-text-muted"
                )}>
                  {node.word}
                </span>
                
                {node.form && (
                  <span className="px-2 py-0.5 text-xs rounded-full bg-bg-surface text-text-muted font-mono">
                    {node.form}
                  </span>
                )}

                {searchQuery && (node.word.includes(searchQuery) || node.meaning.includes(searchQuery)) && (
                  <span className="px-1.5 py-0.5 text-xs rounded bg-accent/20 text-accent">مطابق</span>
                )}
              </div>
              
              <p className="text-sm text-text-muted arabic-text mt-0.5 line-clamp-1">{node.meaning}</p>
              
              {node.metadata && (
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {Object.entries(node.metadata).map(([key, value]) => (
                    <span key={key} className="px-1.5 py-0.5 text-xs rounded bg-bg-surface text-text-muted">
                      {key}: {value}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Click Action */}
            {onNodeClick && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onNodeClick(node);
                }}
                className="btn-icon glass text-text-muted hover:text-primary hover:glass-strong"
                aria-label="عرض التفاصيل"
              >
                <Search className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Children */}
          {showChildren && filteredChildren.length > 0 && (
            <div className="absolute right-[-12px] top-full bottom-0 w-0.5 bg-border/50" />
          )}
          {showChildren && (
            <div className="mt-2 space-y-2">
              {filteredChildren.map((child, index) => 
                renderNode(child, depth + 1, index === filteredChildren.length - 1)
              )}
            </div>
          )}
        </div>
      );
    };

    // Calculate filter counts
    const calculateCounts = (node: DerivationNode) => {
      const counts = { all: 0, verbs: 0, nouns: 0, participles: 0 };
      
      const traverse = (n: DerivationNode) => {
        counts.all++;
        if (n.form) {
          if (n.form.includes("فعل") || n.form.includes("مفاعلة")) counts.verbs++;
          if (n.form.includes("اسم") || n.form.includes("مصدر")) counts.nouns++;
          if (n.form.includes("مفعول") || n.form.includes("فاعل")) counts.participles++;
        }
        n.children?.forEach(traverse);
      };
      
      traverse(node);
      return counts;
    };

    const counts = calculateCounts(root);
    const filters = FILTER_CATEGORIES.map(f => ({ ...f, count: counts[f.id as keyof typeof counts] }));

    return (
      <div ref={ref} className={clsx("derivation-tree", className)} {...props}>
        {/* Search & Filters */}
        {(showFilters || searchQuery) && (
          <div className="glass-card mb-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-text-muted" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {/* Handled by parent */}}
                  placeholder="ابحث في المشتقات..."
                  className="input-glass pr-12"
                  aria-label="ابحث في المشتقات"
                />
              </div>
              
              {showFilters && (
                <div className="flex items-center gap-2">
                  <Filter className="h-5 w-5 text-text-muted" />
                  <select
                    value={activeFilter}
                    onChange={(e) => setActiveFilter(e.target.value)}
                    className="input-glass py-2 px-3 text-sm min-w-[150px]"
                    aria-label="تصفية حسب النوع"
                  >
                    {filters.map((filter) => (
                      <option key={filter.id} value={filter.id}>
                        {filter.label} ({filter.count})
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tree Stats */}
        <div className="flex flex-wrap gap-4 mb-4 text-sm text-text-muted">
          <span className="flex items-center gap-1.5">
            <span className="font-medium text-primary">{counts.all}</span> مشتق إجمالي
          </span>
          <span className="flex items-center gap-1.5">
            <span className="font-medium text-primary">{counts.verbs}</span> فعل
          </span>
          <span className="flex items-center gap-1.5">
            <span className="font-medium text-primary">{counts.nouns}</span> اسم
          </span>
          <span className="flex items-center gap-1.5">
            <span className="font-medium text-primary">{counts.participles}</span> اسم فاعل/مفعول
          </span>
        </div>

        {/* Root Node */}
        <div className="mb-6">
          <div className="glass-card p-4 text-center">
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">الجذر</span>
            </div>
            <div className="text-2xl md:text-3xl font-bold arabic-heading text-primary">{root.word}</div>
            <p className="text-text-muted arabic-text mt-2">{root.meaning}</p>
          </div>
        </div>

        {/* Derivations */}
        <div className="space-y-2">
          {root.children?.filter(filterNode).map((child, index) => 
            renderNode(child, 1, index === (root.children?.filter(filterNode).length || 0) - 1)
          )}
        </div>

        {/* Empty State */}
        {root.children?.filter(filterNode).length === 0 && (
          <div className="glass-card text-center py-8">
            <Search className="h-12 w-12 mx-auto mb-4 text-text-muted opacity-30" />
            <h4 className="text-text-main mb-2">لا توجد مشتقات مطابقة</h4>
            <p className="text-text-muted">جرب تغيير البحث أو التصفية</p>
          </div>
        )}

        {children}
      </div>
    );
  }
);

DerivationTree.displayName = "DerivationTree";