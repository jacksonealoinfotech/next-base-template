'use client';

import { useState } from 'react';
import type { Project, ProjectCategory } from '@/types';
import { cn } from '@/lib/utils';
import { ProjectCard } from './ProjectCard';

interface ProjectsFilterGridProps {
  projects: Project[];
}

const categories: Array<'All' | ProjectCategory> = [
  'All',
  'Web Platform',
  'SaaS Product',
  'E-Commerce',
  'Brand & Design System',
];

export function ProjectsFilterGrid({ projects }: ProjectsFilterGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>(
    'All',
  );

  const filtered =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2"
      >
        {categories.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedCategory(category)}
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

      <div className="mt-10 grid gap-7 md:grid-cols-2">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
