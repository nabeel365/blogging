'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  BookOpen, Clock, Flame, Award, TrendingUp, 
  Bookmark, MessageCircle, Star, Target, Zap,
  Calendar, Trophy, Lock
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { calculateLevel, cn } from '@/lib/utils';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { MOCK_ARTICLES, BADGES } from '@/lib/constants';

type Tab = 'overview' | 'reading' | 'achievements' | 'bookmarks';

export default function DashboardPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>('overview');

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-4">Sign in required</h1>
          <p className="text-[var(--text-secondary)] mb-6">Please sign in to view your dashboard</p>
          <Button onClick={() => router.push('/auth?mode=signin')}>Sign In</Button>
        </div>
      </div>
    );
  }

  const levelInfo = calculateLevel(user.points);
  const userBadges = BADGES.filter(b => user.badges.includes(b.id));

  const stats = [
    { label: 'Articles Read', value: 47, icon: BookOpen, color: '#4F46E5' },
    { label: 'Reading Time', value: '8h 32m', icon: Clock, color: '#7C3AED' },
    { label: 'Current Streak', value: user.readingStreak, icon: Flame, color: '#F97316' },
    { label: 'Points', value: user.points, icon: Zap, color: '#10B981' },
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'reading', label: 'Reading', icon: BookOpen },
    { id: 'achievements', label: 'Achievements', icon: Trophy },
    { id: 'bookmarks', label: 'Bookmarks', icon: Bookmark },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-[var(--text-primary)]" style={{ fontFamily: 'var(--font-heading)' }}>
            Dashboard
          </h1>
          <p className="text-[var(--text-secondary)] mt-1">Track your reading journey and achievements</p>
        </motion.div>

        <div className="flex gap-8">
          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="p-4 text-center">
                    <div 
                      className="w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center"
                      style={{ backgroundColor: `${stat.color}20` }}
                    >
                      <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                    </div>
                    <div className="text-2xl font-bold text-[var(--text-primary)]">{stat.value}</div>
                    <div className="text-sm text-[var(--text-muted)]">{stat.label}</div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as Tab)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors',
                    activeTab === tab.id
                      ? 'bg-[var(--accent-primary)] text-white'
                      : 'bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border)]'
                  )}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Recent Activity */}
                <Card className="p-6">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Recent Activity</h2>
                  <div className="space-y-4">
                    {[
                      { action: 'Read', article: 'The Future of Human-AI Collaboration', time: '2 hours ago' },
                      { action: 'Commented', article: 'The Art of Deep Work', time: '5 hours ago' },
                      { action: 'Bookmarked', article: 'Design Systems: Building for Scale', time: '1 day ago' },
                      { action: 'Read', article: 'The Philosophy of Technology', time: '2 days ago' },
                    ].map((activity, i) => (
                      <div key={i} className="flex items-center gap-4 p-3 bg-[var(--surface-elevated)] rounded-lg">
                        <div className="w-8 h-8 rounded-lg bg-[var(--accent-primary)]/10 flex items-center justify-center">
                          <BookOpen className="w-4 h-4 text-[var(--accent-primary)]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-[var(--text-primary)]">{activity.action}: {activity.article}</p>
                          <p className="text-xs text-[var(--text-muted)]">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Reading Progress */}
                <Card className="p-6">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Reading Goals</h2>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-[var(--text-secondary)]">Weekly Goal</span>
                        <span className="text-sm font-medium text-[var(--text-primary)]">5/7 articles</span>
                      </div>
                      <div className="h-2 bg-[var(--surface-elevated)] rounded-full overflow-hidden">
                        <div className="h-full bg-[var(--accent-primary)] rounded-full" style={{ width: '71%' }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-[var(--text-secondary)]">Monthly Goal</span>
                        <span className="text-sm font-medium text-[var(--text-primary)]">12/20 articles</span>
                      </div>
                      <div className="h-2 bg-[var(--surface-elevated)] rounded-full overflow-hidden">
                        <div className="h-full bg-[var(--accent-secondary)] rounded-full" style={{ width: '60%' }} />
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {activeTab === 'reading' && (
              <Card className="p-6">
                <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Reading History</h2>
                <div className="space-y-3">
                  {MOCK_ARTICLES.slice(0, 5).map((article, i) => (
                    <div 
                      key={article.id}
                      className="flex items-center gap-4 p-3 bg-[var(--surface-elevated)] rounded-lg cursor-pointer hover:border-[var(--accent-primary)] border border-transparent transition-colors"
                      onClick={() => router.push(`/article/${article.slug}`)}
                    >
                      <div className="w-16 h-12 rounded-lg overflow-hidden flex-shrink-0">
                        <img src={article.coverImage} alt={article.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-[var(--text-primary)] truncate">{article.title}</h3>
                        <p className="text-xs text-[var(--text-muted)]">{article.readTime} min read • {article.category}</p>
                      </div>
                      <Badge variant="success" size="sm">Completed</Badge>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {activeTab === 'achievements' && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {BADGES.map((badge, i) => {
                  const isUnlocked = user.badges.includes(badge.id);
                  return (
                    <motion.div
                      key={badge.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Card className={cn(
                        'p-4 text-center',
                        !isUnlocked && 'opacity-50'
                      )}>
                        <div className={cn(
                          'w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center',
                          isUnlocked ? 'bg-[var(--accent-primary)]/10' : 'bg-[var(--surface-elevated)]'
                        )}>
                          {isUnlocked ? (
                            <Award className="w-6 h-6 text-[var(--accent-primary)]" />
                          ) : (
                            <Lock className="w-6 h-6 text-[var(--text-muted)]" />
                          )}
                        </div>
                        <h3 className="font-medium text-[var(--text-primary)]">{badge.name}</h3>
                        <p className="text-xs text-[var(--text-muted)] mt-1">{badge.description}</p>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            )}

            {activeTab === 'bookmarks' && (
              <Card className="p-6">
                <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Saved Articles</h2>
                <div className="space-y-3">
                  {MOCK_ARTICLES.slice(0, 4).map((article) => (
                    <div 
                      key={article.id}
                      className="flex items-center gap-4 p-3 bg-[var(--surface-elevated)] rounded-lg cursor-pointer hover:border-[var(--accent-primary)] border border-transparent transition-colors"
                      onClick={() => router.push(`/article/${article.slug}`)}
                    >
                      <div className="w-16 h-12 rounded-lg overflow-hidden flex-shrink-0">
                        <img src={article.coverImage} alt={article.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-[var(--text-primary)] truncate">{article.title}</h3>
                        <p className="text-xs text-[var(--text-muted)]">{article.author.name} • {article.readTime} min</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <aside className="w-72 flex-shrink-0 hidden lg:block">
            {/* Profile Card */}
            <Card className="p-6 mb-6">
              <div className="text-center">
                <Avatar src={user.photoURL} name={user.displayName} size="xl" className="mx-auto mb-4" />
                <h2 className="text-xl font-bold text-[var(--text-primary)]">{user.displayName}</h2>
                <p className="text-sm text-[var(--text-muted)]">{user.email}</p>
                
                {/* Level Progress */}
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="primary">{levelInfo.level}</Badge>
                    <span className="text-xs text-[var(--text-muted)]">{user.points} / {levelInfo.progress + 100} XP</span>
                  </div>
                  <div className="h-2 bg-[var(--surface-elevated)] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] rounded-full transition-all"
                      style={{ width: `${levelInfo.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            </Card>

            {/* Badges */}
            <Card className="p-6">
              <h3 className="font-semibold text-[var(--text-primary)] mb-4">Your Badges</h3>
              <div className="flex flex-wrap gap-2">
                {userBadges.map(badge => (
                  <div key={badge.id} className="tooltip" data-tooltip={badge.description}>
                    <div className="w-10 h-10 rounded-lg bg-[var(--accent-primary)]/10 flex items-center justify-center">
                      <Award className="w-5 h-5 text-[var(--accent-primary)]" />
                    </div>
                  </div>
                ))}
                {BADGES.filter(b => !user.badges.includes(b.id)).slice(0, 3).map(badge => (
                  <div key={badge.id} className="w-10 h-10 rounded-lg bg-[var(--surface-elevated)] flex items-center justify-center opacity-50">
                    <Lock className="w-4 h-4 text-[var(--text-muted)]" />
                  </div>
                ))}
              </div>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}