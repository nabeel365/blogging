'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
  Clock, Eye, Bookmark, Share2, MessageCircle, ChevronLeft, 
  Volume2, List, FileText, Sparkles, ThumbsUp, Heart, Lightbulb, HelpCircle,
  X, Send, Minimize2, Maximize2, ArrowLeft
} from 'lucide-react';
import { MOCK_ARTICLES, MOCK_COMMENTS, CATEGORIES } from '@/lib/constants';
import { formatDate, cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

type ReadingMode = 'full' | 'summary' | 'bullet' | 'audio';

export default function ArticlePage() {
  const params = useParams();
  const slug = params?.slug as string;
  const { user, updatePoints } = useAuth();
  
  const [readingMode, setReadingMode] = useState<ReadingMode>('full');
  const [isAICompanionOpen, setIsAICompanionOpen] = useState(true);
  const [aiMessages, setAIMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([]);
  const [aiInput, setAIInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [showHighlightPopup, setShowHighlightPopup] = useState(false);
  const [selectedText, setSelectedText] = useState('');

  const article = MOCK_ARTICLES.find(a => a.slug === slug) || MOCK_ARTICLES[0];
  const comments = MOCK_COMMENTS.filter(c => c.articleId === article.id);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setReadingProgress(Math.min(progress, 100));
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (user && readingProgress > 50) {
      updatePoints(10);
    }
  }, [readingProgress]);

  const handleAISubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInput.trim() || isGenerating) return;

    const userMessage = aiInput.trim();
    setAIMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setAIInput('');
    setIsGenerating(true);

    // Simulate AI response
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    let response = '';
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('summary')) {
      response = `## Summary\n\n${article.excerpt}\n\nThis article explores key concepts in ${article.category} through a thoughtful analysis of current trends and future implications.`;
    } else if (lowerMessage.includes('explain') || lowerMessage.includes('what is')) {
      response = `## Key Concept\n\nThis article discusses ${article.title.toLowerCase()}. The main points include:\n\n1. **Context**: Understanding the broader landscape\n2. **Analysis**: Deep dive into the subject matter\n3. **Implications**: What this means for the future`;
    } else if (lowerMessage.includes('example')) {
      response = `## Examples from the Article\n\nThe article provides several practical examples:\n\n- Real-world applications of the concepts discussed\n- Case studies demonstrating implementation\n- Best practices for adoption`;
    } else if (lowerMessage.includes('takeaway') || lowerMessage.includes('key point')) {
      response = `## Key Takeaways\n\n• ${article.title} offers valuable insights into ${article.category}\n• The author emphasizes practical application over theory\n• Recommended for both beginners and experienced readers`;
    } else {
      response = `I'd be happy to help you understand this article better! Here are some things I can do:\n\n- **Summarize** the main points\n- **Explain** specific concepts\n- Provide **examples** from the article\n- Generate **key takeaways**\n\nWhat would you like to know more about?`;
    }

    setAIMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setIsGenerating(false);
  };

  const handleTextSelection = () => {
    const selection = window.getSelection();
    const text = selection?.toString();
    if (text && text.length > 0) {
      setSelectedText(text);
      setShowHighlightPopup(true);
    }
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !user) return;
    
    // In a real app, this would save to the database
    console.log('New comment:', newComment);
    setNewComment('');
  };

  const categoryColor = CATEGORIES.find(c => c.id === article.category)?.color || '#4F46E5';

  const renderContent = () => {
    if (readingMode === 'summary') {
      return (
        <div className="prose">
          <h2>Summary</h2>
          <p className="text-lg text-[var(--text-secondary)]">{article.excerpt}</p>
          <div className="mt-8 p-6 bg-[var(--surface-elevated)] rounded-xl border border-[var(--border)]">
            <h3 className="text-lg font-semibold mb-3">Quick Overview</h3>
            <ul className="space-y-2">
              <li>📖 {article.readTime} min read</li>
              <li>👁️ {article.views.toLocaleString()} views</li>
              <li>❤️ {article.likes} likes</li>
              <li>🏷️ {article.tags.join(', ')}</li>
            </ul>
          </div>
        </div>
      );
    }

    if (readingMode === 'bullet') {
      return (
        <div className="prose">
          <h2>Key Points</h2>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-[var(--accent-primary)] text-white text-sm flex items-center justify-center flex-shrink-0">1</span>
              <span>The emergence of AI is reshaping how we create, think, and work together</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-[var(--accent-primary)] text-white text-sm flex items-center justify-center flex-shrink-0">2</span>
              <span>The future belongs to those who learn to collaborate with AI rather than compete against it</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-[var(--accent-primary)] text-white text-sm flex items-center justify-center flex-shrink-0">3</span>
              <span>AI excels at handling repetitive tasks, analyzing vast datasets, and identifying patterns</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-[var(--accent-primary)] text-white text-sm flex items-center justify-center flex-shrink-0">4</span>
              <span>Human qualities like empathy, creativity, and contextual understanding remain irreplaceable</span>
            </li>
          </ul>
        </div>
      );
    }

    return (
      <div 
        className="prose"
        onMouseUp={handleTextSelection}
        dangerouslySetInnerHTML={{ __html: article.content }}
      />
    );
  };

  return (
    <div className="min-h-screen">
      {/* Reading Progress Bar */}
      <div className="fixed top-[72px] left-0 right-0 h-1 bg-[var(--surface-elevated)] z-40">
        <div 
          className="h-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] transition-all duration-150"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Back Link */}
            <Link href="/" className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] mb-6">
              <ArrowLeft className="w-4 h-4" />
              Back to home
            </Link>

            {/* Article Header */}
            <motion.header
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <Badge variant="primary" style={{ backgroundColor: `${categoryColor}20`, color: categoryColor }}>
                  {article.category}
                </Badge>
                <span className="text-sm text-[var(--text-muted)]">{formatDate(article.publishedAt)}</span>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
                {article.title}
              </h1>
              
              <p className="text-lg text-[var(--text-secondary)] mb-6">{article.excerpt}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Avatar src={article.author.avatar} name={article.author.name} size="lg" />
                  <div>
                    <p className="font-medium text-[var(--text-primary)]">{article.author.name}</p>
                    <div className="flex items-center gap-3 text-sm text-[var(--text-muted)]">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {article.readTime} min
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {article.views.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsBookmarked(!isBookmarked)}
                    className={cn(
                      'p-2 rounded-lg transition-colors',
                      isBookmarked 
                        ? 'text-[var(--accent-primary)] bg-[var(--accent-primary)]/10' 
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]'
                    )}
                  >
                    <Bookmark className={cn('w-5 h-5', isBookmarked && 'fill-current')} />
                  </button>
                  <button className="p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)] rounded-lg transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.header>

            {/* Cover Image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="aspect-video rounded-2xl overflow-hidden mb-8"
            >
              <img
                src={article.coverImage}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Reading Mode Toggle */}
            <div className="flex items-center gap-2 mb-8 p-2 bg-[var(--surface-elevated)] rounded-xl">
              <button
                onClick={() => setReadingMode('full')}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  readingMode === 'full'
                    ? 'bg-[var(--surface)] text-[var(--text-primary)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                )}
              >
                <FileText className="w-4 h-4" />
                Full
              </button>
              <button
                onClick={() => setReadingMode('summary')}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  readingMode === 'summary'
                    ? 'bg-[var(--surface)] text-[var(--text-primary)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                )}
              >
                <Sparkles className="w-4 h-4" />
                Summary
              </button>
              <button
                onClick={() => setReadingMode('bullet')}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  readingMode === 'bullet'
                    ? 'bg-[var(--surface)] text-[var(--text-primary)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                )}
              >
                <List className="w-4 h-4" />
                Bullet
              </button>
              <button
                onClick={() => setReadingMode('audio')}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  readingMode === 'audio'
                    ? 'bg-[var(--surface)] text-[var(--text-primary)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                )}
              >
                <Volume2 className="w-4 h-4" />
                Audio
              </button>
            </div>

            {/* Article Content */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="max-w-none"
            >
              {renderContent()}
            </motion.article>

            {/* Tags */}
            <div className="mt-12 pt-8 border-t border-[var(--border)]">
              <div className="flex flex-wrap gap-2">
                {article.tags.map(tag => (
                  <Link key={tag} href={`/explore?tag=${tag}`}>
                    <Badge variant="default" className="cursor-pointer hover:bg-[var(--surface-elevated)]">
                      {tag}
                    </Badge>
                  </Link>
                ))}
              </div>
            </div>

            {/* Comments Section */}
            <section className="mt-12 pt-8 border-t border-[var(--border)]">
              <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
                Comments ({comments.length})
              </h2>

              {/* Comment Form */}
              {user ? (
                <form onSubmit={handleCommentSubmit} className="mb-8">
                  <div className="flex gap-4">
                    <Avatar src={user.photoURL} name={user.displayName} size="md" />
                    <div className="flex-1">
                      <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Share your thoughts..."
                        className="w-full px-4 py-3 bg-[var(--surface)] border border-[var(--border)] rounded-xl text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent-primary)] transition-colors resize-none"
                        rows={3}
                      />
                      <div className="flex justify-end mt-2">
                        <Button type="submit" disabled={!newComment.trim()}>
                          Post Comment
                        </Button>
                      </div>
                    </div>
                  </div>
                </form>
              ) : (
                <Card className="p-6 mb-8 text-center">
                  <p className="text-[var(--text-secondary)]">Sign in to join the discussion</p>
                </Card>
              )}

              {/* Comments List */}
              <div className="space-y-6">
                {comments.map(comment => (
                  <Card key={comment.id} className="p-5">
                    <div className="flex gap-4">
                      <Avatar src={comment.user.avatar} name={comment.user.name} size="md" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-medium text-[var(--text-primary)]">{comment.user.name}</span>
                          <span className="text-sm text-[var(--text-muted)]">{formatDate(comment.createdAt)}</span>
                        </div>
                        <p className="text-[var(--text-secondary)]">{comment.content}</p>
                        <div className="flex items-center gap-4 mt-3">
                          <button className="flex items-center gap-1 text-sm text-[var(--text-muted)] hover:text-[var(--accent-primary)]">
                            <ThumbsUp className="w-4 h-4" />
                            {comment.reactions.like}
                          </button>
                          <button className="flex items-center gap-1 text-sm text-[var(--text-muted)] hover:text-[var(--error)]">
                            <Heart className="w-4 h-4" />
                            {comment.reactions.love}
                          </button>
                          <button className="flex items-center gap-1 text-sm text-[var(--text-muted)] hover:text-[var(--warning)]">
                            <Lightbulb className="w-4 h-4" />
                            {comment.reactions.insightful}
                          </button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          </div>

          {/* AI Companion Sidebar */}
          <AnimatePresence>
            {isAICompanionOpen && (
              <motion.aside
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="w-80 flex-shrink-0 hidden lg:block"
              >
                <Card className="sticky top-24 overflow-hidden">
                  {/* Header */}
                  <div className="p-4 border-b border-[var(--border)] flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-[var(--accent-primary)]" />
                      <span className="font-semibold text-[var(--text-primary)]">AI Companion</span>
                    </div>
                    <button
                      onClick={() => setIsAICompanionOpen(false)}
                      className="p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    >
                      <Minimize2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Quick Actions */}
                  <div className="p-3 border-b border-[var(--border)] flex flex-wrap gap-2">
                    <button
                      onClick={() => setAIInput('Summarize this article')}
                      className="px-2 py-1 text-xs bg-[var(--surface-elevated)] text-[var(--text-secondary)] rounded-lg hover:bg-[var(--border)] transition-colors"
                    >
                      Summary
                    </button>
                    <button
                      onClick={() => setAIInput('Explain the main concepts')}
                      className="px-2 py-1 text-xs bg-[var(--surface-elevated)] text-[var(--text-secondary)] rounded-lg hover:bg-[var(--border)] transition-colors"
                    >
                      Explain
                    </button>
                    <button
                      onClick={() => setAIInput('Give me examples from the article')}
                      className="px-2 py-1 text-xs bg-[var(--surface-elevated)] text-[var(--text-secondary)] rounded-lg hover:bg-[var(--border)] transition-colors"
                    >
                      Examples
                    </button>
                    <button
                      onClick={() => setAIInput('What are the key takeaways?')}
                      className="px-2 py-1 text-xs bg-[var(--surface-elevated)] text-[var(--text-secondary)] rounded-lg hover:bg-[var(--border)] transition-colors"
                    >
                      Takeaways
                    </button>
                  </div>

                  {/* Messages */}
                  <div className="h-[400px] overflow-y-auto p-4 space-y-4">
                    {aiMessages.length === 0 ? (
                      <div className="text-center text-[var(--text-muted)] py-8">
                        <Sparkles className="w-8 h-8 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">Ask me anything about this article</p>
                      </div>
                    ) : (
                      aiMessages.map((msg, i) => (
                        <div
                          key={i}
                          className={cn(
                            'p-3 rounded-xl text-sm',
                            msg.role === 'user'
                              ? 'bg-[var(--accent-primary)] text-white ml-8'
                              : 'bg-[var(--surface-elevated)] text-[var(--text-primary)] mr-4'
                          )}
                        >
                          {msg.content}
                        </div>
                      ))
                    )}
                    {isGenerating && (
                      <div className="flex items-center gap-2 text-[var(--text-muted)]">
                        <div className="w-2 h-2 bg-[var(--accent-primary)] rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-[var(--accent-primary)] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                        <div className="w-2 h-2 bg-[var(--accent-primary)] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                      </div>
                    )}
                  </div>

                  {/* Input */}
                  <form onSubmit={handleAISubmit} className="p-3 border-t border-[var(--border)]">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={aiInput}
                        onChange={(e) => setAIInput(e.target.value)}
                        placeholder="Ask about this article..."
                        className="flex-1 px-3 py-2 text-sm bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent-primary)] transition-colors"
                      />
                      <button
                        type="submit"
                        disabled={!aiInput.trim() || isGenerating}
                        className="p-2 bg-[var(--accent-primary)] text-white rounded-lg hover:bg-[var(--accent-secondary)] transition-colors disabled:opacity-50"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                </Card>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* AI Companion Toggle Button */}
          {!isAICompanionOpen && (
            <button
              onClick={() => setIsAICompanionOpen(true)}
              className="fixed bottom-6 right-6 p-4 bg-[var(--accent-primary)] text-white rounded-full shadow-lg hover:bg-[var(--accent-secondary)] transition-colors z-50"
            >
              <Sparkles className="w-6 h-6" />
            </button>
          )}
        </div>
      </div>

      {/* Highlight Popup */}
      <AnimatePresence>
        {showHighlightPopup && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 p-3 bg-[var(--surface)] border border-[var(--border)] rounded-xl shadow-[var(--shadow-elevated)] z-50"
          >
            <p className="text-sm text-[var(--text-muted)] mb-2 truncate max-w-xs">{selectedText}</p>
            <div className="flex gap-2">
              <Button size="sm" variant="ghost">
                <MessageCircle className="w-4 h-4" />
                Comment
              </Button>
              <Button size="sm" variant="ghost">
                <Bookmark className="w-4 h-4" />
                Save
              </Button>
              <button
                onClick={() => setShowHighlightPopup(false)}
                className="p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}