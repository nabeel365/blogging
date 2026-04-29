'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Clock, Eye, Bookmark, MoreHorizontal } from 'lucide-react';
import { cn, formatDate, truncate } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';

interface ArticleCardProps {
  article: {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    coverImage: string;
    author: {
      name: string;
      avatar: string;
    };
    category: string;
    readTime: number;
    publishedAt: string;
    views: number;
    likes?: number;
  };
  variant?: 'default' | 'featured' | 'compact' | 'horizontal';
  index?: number;
}

export function ArticleCard({ article, variant = 'default', index = 0 }: ArticleCardProps) {
  const categoryColors: Record<string, string> = {
    technology: '#4F46E5',
    design: '#7C3AED',
    productivity: '#10B981',
    philosophy: '#F59E0B',
    science: '#EF4444',
    arts: '#EC4899',
    business: '#06B6D4',
    lifestyle: '#8B5CF6',
  };

  const categoryColor = categoryColors[article.category] || '#4F46E5';

  if (variant === 'horizontal') {
    return (
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className="group"
      >
        <Link href={`/article/${article.slug}`} className="flex gap-6 p-4 bg-[var(--surface)] border border-[var(--border)] rounded-xl hover:border-[var(--accent-primary)]/30 transition-colors">
          <div className="w-32 h-24 flex-shrink-0 rounded-lg overflow-hidden">
            <img
              src={article.coverImage}
              alt={article.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <span
                className="text-xs font-medium uppercase tracking-wider"
                style={{ color: categoryColor }}
              >
                {article.category}
              </span>
              <span className="text-xs text-[var(--text-muted)]">•</span>
              <span className="text-xs text-[var(--text-muted)]">{formatDate(article.publishedAt)}</span>
            </div>
            <h3 className="text-lg font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors line-clamp-2" style={{ fontFamily: 'var(--font-heading)' }}>
              {article.title}
            </h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)] line-clamp-1">{truncate(article.excerpt, 100)}</p>
          </div>
        </Link>
      </motion.article>
    );
  }

  if (variant === 'featured') {
    return (
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className="group"
      >
        <Link href={`/article/${article.slug}`} className="block">
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-4">
            <img
              src={article.coverImage}
              alt={article.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <span
                className="inline-block px-3 py-1 text-xs font-medium text-white rounded-full"
                style={{ backgroundColor: categoryColor }}
              >
                {article.category}
              </span>
            </div>
          </div>
          <div className="space-y-3">
            <h2 className="text-2xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>
              {article.title}
            </h2>
            <p className="text-[var(--text-secondary)] line-clamp-2">{article.excerpt}</p>
            <div className="flex items-center gap-4">
              <Avatar src={article.author.avatar} name={article.author.name} size="sm" />
              <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                <span className="font-medium text-[var(--text-primary)]">{article.author.name}</span>
                <span>•</span>
                <span>{formatDate(article.publishedAt)}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {article.readTime} min read
                </span>
              </div>
            </div>
          </div>
        </Link>
      </motion.article>
    );
  }

  if (variant === 'compact') {
    return (
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
      >
        <Link href={`/article/${article.slug}`} className="flex gap-4 group">
          <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden">
            <img
              src={article.coverImage}
              alt={article.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors line-clamp-2">
              {article.title}
            </h3>
            <div className="flex items-center gap-2 mt-1 text-xs text-[var(--text-muted)]">
              <span>{formatDate(article.publishedAt)}</span>
              <span>•</span>
              <span>{article.readTime} min</span>
            </div>
          </div>
        </Link>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group"
    >
      <Link href={`/article/${article.slug}`} className="block">
        <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-4">
          <img
            src={article.coverImage}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => {
                e.preventDefault();
              }}
              className="p-2 bg-[var(--surface)]/90 backdrop-blur-sm rounded-lg shadow-md hover:bg-[var(--surface)] transition-colors"
            >
              <Bookmark className="w-4 h-4 text-[var(--text-secondary)]" />
            </button>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="primary" size="sm">{article.category}</Badge>
          </div>
          <h3 className="text-lg font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors line-clamp-2" style={{ fontFamily: 'var(--font-heading)' }}>
            {article.title}
          </h3>
          <p className="text-sm text-[var(--text-secondary)] line-clamp-2">{truncate(article.excerpt, 120)}</p>
          <div className="flex items-center gap-3 pt-2">
            <Avatar src={article.author.avatar} name={article.author.name} size="sm" />
            <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <span className="font-medium text-[var(--text-secondary)]">{article.author.name}</span>
              <span>•</span>
              <span>{formatDate(article.publishedAt)}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}