'use client';

import { useState } from 'react';
import type { BlogPost } from '@/types';
import { cn } from '@/lib/utils';
import { BlogCard } from './BlogCard';

interface BlogFilterGridProps {
  posts: BlogPost[];
}

export function BlogFilterGrid({ posts }: BlogFilterGridProps) {
  const categories = ['All', ...Array.from(new Set(posts.map((p) => p.category)))];
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? posts
      : posts.filter((post) => post.category === activeCategory);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter articles by topic"
        className="flex flex-wrap gap-2"
      >
        {categories.map((category) => {
          const isSelected = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveCategory(category)}
              className={cn(
                'cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-colors sm:text-sm',
                isSelected
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-surface text-muted hover:border-border-strong hover:text-foreground',
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
