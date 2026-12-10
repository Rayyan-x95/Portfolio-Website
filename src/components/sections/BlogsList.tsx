"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { FadeUp } from "@/components/ui/FadeUp";
import { posts } from "@/lib/blog-data";

export function BlogsList() {
  const [query, setQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string>("All");

  const availableTags = useMemo(() => {
    const counts = new Map<string, number>();
    posts.forEach((p) => {
      p.tags.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1));
    });
    const sorted = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([tag]) => tag);
    return ["All", ...sorted];
  }, []);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesTag =
        selectedTag === "All" || post.tags.includes(selectedTag);
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchesTag && matchesQuery;
    });
  }, [query, selectedTag]);

  return (
    <main className="flex min-h-screen flex-col w-full pb-16">
      <PageHeader
        eyebrow="Blogs"
        title="Technical Writing"
        description="Deep-dive guides on Android kernel benchmarking, AOSP architecture, AI agents, and UI engineering."
      />

      <div className="mx-auto max-w-[1360px] w-full px-4 sm:px-6 lg:px-8 pt-10">
        {/* Search & Filter Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-10 border-b border-border-subtle">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter articles by topic">
            {availableTags.map((tag) => {
              const active = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTag(tag)}
                  className={`min-h-[38px] px-4 rounded-lg font-mono text-xs tracking-[0.04em] border transition-colors ${
                    active
                      ? "bg-accent-primary text-[#09090B] border-accent-primary font-semibold"
                      : "bg-surface text-text-secondary border-border-subtle hover:border-border-strong hover:text-foreground"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <input
              id="blog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full min-h-[42px] pl-10 pr-9 rounded-lg bg-surface border border-border-subtle focus:border-accent-primary text-sm text-foreground placeholder:text-text-muted outline-none transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-foreground"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Articles Grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post, index) => (
              <FadeUp key={post.slug} delay={(index % 3) * 0.05}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col justify-between h-full p-7 rounded-2xl bg-surface border border-border-subtle hover:border-accent-primary/60 transition-colors duration-150"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <div className="flex items-center gap-2 font-mono text-xs text-text-muted">
                        <span>{post.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{post.readTime}</span>
                      </div>
                      <span className="w-9 h-9 rounded-lg bg-inset border border-border-subtle flex items-center justify-center text-text-secondary group-hover:bg-accent-primary group-hover:text-[#09090B] group-hover:border-accent-primary transition-colors">
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>

                    <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-foreground group-hover:text-accent-primary transition-colors leading-snug mb-3">
                      {post.title}
                    </h2>

                    <p className="text-sm text-text-secondary leading-relaxed line-clamp-3 mb-6">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-5 border-t border-border-subtle">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-inset border border-border-subtle font-mono text-[11px] tracking-[0.04em] text-text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>
        ) : (
          <div className="py-16 px-6 text-center rounded-2xl bg-surface border border-border-subtle space-y-4">
            <p className="font-heading text-xl font-medium text-foreground">
              No articles matched your filter
            </p>
            <p className="text-sm text-text-secondary max-w-md mx-auto">
              Try clearing your search term or switching back to all engineering topics.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedTag("All");
              }}
              className="inline-flex min-h-[44px] items-center px-6 rounded-lg bg-accent-primary text-[#09090B] font-heading text-xs font-medium tracking-[0.04em]"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
