import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string): string {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatReadTime(content: string): number {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  return Math.ceil(words / wordsPerMinute);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/--+/g, '-')
    .trim();
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trim() + '...';
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15);
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function calculateLevel(points: number): { level: string; title: string; progress: number } {
  const levels = [
    { threshold: 0, title: 'Reader' },
    { threshold: 100, title: 'Thinker' },
    { threshold: 500, title: 'Expert' },
    { threshold: 1000, title: 'Master' },
  ];

  for (let i = levels.length - 1; i >= 0; i--) {
    if (points >= levels[i].threshold) {
      const currentThreshold = levels[i].threshold;
      const nextThreshold = levels[i + 1]?.threshold || points + 500;
      const progress = ((points - currentThreshold) / (nextThreshold - currentThreshold)) * 100;
      return {
        level: levels[i].title,
        title: levels[i].title,
        progress: Math.min(progress, 100),
      };
    }
  }

  return { level: 'Reader', title: 'Reader', progress: 0 };
}