'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import Image from '@tiptap/extension-image';
import Link from '@tiptap/extension-link';
import Underline from '@tiptap/extension-underline';
import { 
  Bold, Italic, Underline as UnderlineIcon, Strikethrough, 
  Heading1, Heading2, Heading3, List, ListOrdered, 
  Quote, Code, Image as ImageIcon, Link as LinkIcon, 
  Undo, Redo, Eye, Save, Send, Settings, X, Check,
  AlertCircle, Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { CATEGORIES, TAGS } from '@/lib/constants';

export default function EditorPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [category, setCategory] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [coverImage, setCoverImage] = useState('');
  const [isPreview, setIsPreview] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [seoScore, setSeoScore] = useState(0);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: 'Start writing your story...',
      }),
      Image.configure({
        HTMLAttributes: {
          class: 'rounded-xl max-w-full',
        },
      }),
      Link.configure({
        openOnClick: false,
      }),
      Underline,
    ],
    content: '',
    editorProps: {
      attributes: {
        class: 'tiptap-editor prose prose-lg max-w-none focus:outline-none min-h-[400px]',
      },
    },
  });

  const calculateSeoScore = useCallback(() => {
    let score = 0;
    if (title.length > 0) score += 20;
    if (title.length > 30) score += 10;
    if (excerpt.length > 0) score += 20;
    if (excerpt.length > 100) score += 10;
    if (category) score += 10;
    if (selectedTags.length > 0) score += 10;
    if (coverImage) score += 10;
    if (editor?.getText().length && editor.getText().length > 500) score += 10;
    setSeoScore(score);
  }, [title, excerpt, category, selectedTags, coverImage, editor]);

  useState(() => {
    calculateSeoScore();
  });

  const handleSaveDraft = async () => {
    setIsSaving(true);
    // Simulate saving
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSaving(false);
    alert('Draft saved successfully!');
  };

  const handlePublish = async () => {
    if (!title || !editor?.getText()) {
      alert('Please add a title and content before publishing.');
      return;
    }
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSaving(false);
    router.push('/');
  };

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const addImage = () => {
    const url = window.prompt('Enter image URL:');
    if (url && editor) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  };

  const addLink = () => {
    const url = window.prompt('Enter URL:');
    if (url && editor) {
      editor.chain().focus().setLink({ href: url }).run();
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-4">Sign in required</h1>
          <p className="text-[var(--text-secondary)] mb-6">Please sign in to create articles</p>
          <Button onClick={() => router.push('/auth?mode=signin')}>Sign In</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Header */}
      <header className="sticky top-[72px] z-30 bg-[var(--surface)]/80 backdrop-blur-xl border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.back()}
                className="p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)] rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="text-sm text-[var(--text-muted)]">Draft - Unsaved</span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsPreview(!isPreview)}
              >
                <Eye className="w-4 h-4 mr-1" />
                Preview
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSaveDraft}
                isLoading={isSaving}
              >
                <Save className="w-4 h-4 mr-1" />
                Save Draft
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={handlePublish}
                isLoading={isSaving}
              >
                <Send className="w-4 h-4 mr-1" />
                Publish
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Main Editor */}
          <div className="flex-1 min-w-0">
            {isPreview ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="max-w-3xl mx-auto"
              >
                {coverImage && (
                  <div className="aspect-video rounded-2xl overflow-hidden mb-8">
                    <img src={coverImage} alt="Cover" className="w-full h-full object-cover" />
                  </div>
                )}
                {category && (
                  <Badge variant="primary" className="mb-4">{category}</Badge>
                )}
                <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
                  {title || 'Untitled Article'}
                </h1>
                <p className="text-xl text-[var(--text-secondary)] mb-8">{excerpt}</p>
                <div 
                  className="prose"
                  dangerouslySetInnerHTML={{ __html: editor?.getHTML() || '' }}
                />
              </motion.div>
            ) : (
              <div className="max-w-3xl mx-auto">
                {/* Cover Image */}
                <div className="mb-8">
                  {coverImage ? (
                    <div className="relative aspect-video rounded-xl overflow-hidden group">
                      <img src={coverImage} alt="Cover" className="w-full h-full object-cover" />
                      <button
                        onClick={() => setCoverImage('')}
                        className="absolute top-3 right-3 p-2 bg-[var(--surface)]/90 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        const url = window.prompt('Enter cover image URL:');
                        if (url) setCoverImage(url);
                      }}
                      className="w-full aspect-video border-2 border-dashed border-[var(--border)] rounded-xl flex items-center justify-center text-[var(--text-muted)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
                    >
                      <div className="text-center">
                        <ImageIcon className="w-8 h-8 mx-auto mb-2" />
                        <span className="text-sm">Add cover image</span>
                      </div>
                    </button>
                  )}
                </div>

                {/* Title */}
                <input
                  type="text"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    calculateSeoScore();
                  }}
                  placeholder="Article title..."
                  className="w-full text-4xl font-bold bg-transparent text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none mb-4"
                  style={{ fontFamily: 'var(--font-heading)' }}
                />

                {/* Excerpt */}
                <textarea
                  value={excerpt}
                  onChange={(e) => {
                    setExcerpt(e.target.value);
                    calculateSeoScore();
                  }}
                  placeholder="Write a brief excerpt..."
                  className="w-full text-lg bg-transparent text-[var(--text-secondary)] placeholder:text-[var(--text-muted)] outline-none resize-none mb-8"
                  rows={2}
                />

                {/* Toolbar */}
                <div className="sticky top-[130px] z-20 bg-[var(--surface)]/80 backdrop-blur-xl border border-[var(--border)] rounded-xl mb-6">
                  <div className="flex items-center gap-1 p-2 flex-wrap">
                    <button
                      onClick={() => editor?.chain().focus().toggleBold().run()}
                      className={cn(
                        'p-2 rounded-lg transition-colors',
                        editor?.isActive('bold')
                          ? 'bg-[var(--accent-primary)] text-white'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]'
                      )}
                    >
                      <Bold className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => editor?.chain().focus().toggleItalic().run()}
                      className={cn(
                        'p-2 rounded-lg transition-colors',
                        editor?.isActive('italic')
                          ? 'bg-[var(--accent-primary)] text-white'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]'
                      )}
                    >
                      <Italic className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => editor?.chain().focus().toggleUnderline().run()}
                      className={cn(
                        'p-2 rounded-lg transition-colors',
                        editor?.isActive('underline')
                          ? 'bg-[var(--accent-primary)] text-white'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]'
                      )}
                    >
                      <UnderlineIcon className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => editor?.chain().focus().toggleStrike().run()}
                      className={cn(
                        'p-2 rounded-lg transition-colors',
                        editor?.isActive('strike')
                          ? 'bg-[var(--accent-primary)] text-white'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]'
                      )}
                    >
                      <Strikethrough className="w-4 h-4" />
                    </button>

                    <div className="w-px h-6 bg-[var(--border)] mx-1" />

                    <button
                      onClick={() => editor?.chain().focus().toggleHeading({ level: 1 }).run()}
                      className={cn(
                        'p-2 rounded-lg transition-colors',
                        editor?.isActive('heading', { level: 1 })
                          ? 'bg-[var(--accent-primary)] text-white'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]'
                      )}
                    >
                      <Heading1 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}
                      className={cn(
                        'p-2 rounded-lg transition-colors',
                        editor?.isActive('heading', { level: 2 })
                          ? 'bg-[var(--accent-primary)] text-white'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]'
                      )}
                    >
                      <Heading2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()}
                      className={cn(
                        'p-2 rounded-lg transition-colors',
                        editor?.isActive('heading', { level: 3 })
                          ? 'bg-[var(--accent-primary)] text-white'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]'
                      )}
                    >
                      <Heading3 className="w-4 h-4" />
                    </button>

                    <div className="w-px h-6 bg-[var(--border)] mx-1" />

                    <button
                      onClick={() => editor?.chain().focus().toggleBulletList().run()}
                      className={cn(
                        'p-2 rounded-lg transition-colors',
                        editor?.isActive('bulletList')
                          ? 'bg-[var(--accent-primary)] text-white'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]'
                      )}
                    >
                      <List className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => editor?.chain().focus().toggleOrderedList().run()}
                      className={cn(
                        'p-2 rounded-lg transition-colors',
                        editor?.isActive('orderedList')
                          ? 'bg-[var(--accent-primary)] text-white'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]'
                      )}
                    >
                      <ListOrdered className="w-4 h-4" />
                    </button>

                    <div className="w-px h-6 bg-[var(--border)] mx-1" />

                    <button
                      onClick={() => editor?.chain().focus().toggleBlockquote().run()}
                      className={cn(
                        'p-2 rounded-lg transition-colors',
                        editor?.isActive('blockquote')
                          ? 'bg-[var(--accent-primary)] text-white'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]'
                      )}
                    >
                      <Quote className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => editor?.chain().focus().toggleCodeBlock().run()}
                      className={cn(
                        'p-2 rounded-lg transition-colors',
                        editor?.isActive('codeBlock')
                          ? 'bg-[var(--accent-primary)] text-white'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]'
                      )}
                    >
                      <Code className="w-4 h-4" />
                    </button>
                    <button
                      onClick={addImage}
                      className="p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)] rounded-lg transition-colors"
                    >
                      <ImageIcon className="w-4 h-4" />
                    </button>
                    <button
                      onClick={addLink}
                      className="p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)] rounded-lg transition-colors"
                    >
                      <LinkIcon className="w-4 h-4" />
                    </button>

                    <div className="w-px h-6 bg-[var(--border)] mx-1" />

                    <button
                      onClick={() => editor?.chain().focus().undo().run()}
                      disabled={!editor?.can().undo()}
                      className="p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)] rounded-lg transition-colors disabled:opacity-50"
                    >
                      <Undo className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => editor?.chain().focus().redo().run()}
                      disabled={!editor?.can().redo()}
                      className="p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)] rounded-lg transition-colors disabled:opacity-50"
                    >
                      <Redo className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Editor Content */}
                <EditorContent editor={editor} />
              </div>
            )}
          </div>

          {/* Settings Sidebar */}
          <aside className="w-80 flex-shrink-0 hidden lg:block">
            <div className="sticky top-24 space-y-6">
              {/* SEO Score */}
              <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-medium text-[var(--text-primary)]">SEO Score</span>
                  <div className="flex items-center gap-1">
                    <Sparkles className="w-4 h-4 text-[var(--accent-primary)]" />
                    <span className="text-sm font-medium text-[var(--accent-primary)]">{seoScore}%</span>
                  </div>
                </div>
                <div className="h-2 bg-[var(--surface-elevated)] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] transition-all duration-300"
                    style={{ width: `${seoScore}%` }}
                  />
                </div>
                {seoScore < 70 && (
                  <p className="text-xs text-[var(--text-muted)] mt-2 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    Add title, excerpt, and tags to improve SEO
                  </p>
                )}
              </div>

              {/* Category */}
              <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-4">
                <h3 className="font-medium text-[var(--text-primary)] mb-3">Category</h3>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setCategory(category === cat.id ? '' : cat.id);
                        calculateSeoScore();
                      }}
                      className={cn(
                        'px-3 py-1.5 text-sm rounded-full transition-colors',
                        category === cat.id
                          ? 'text-white'
                          : 'bg-[var(--surface-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      )}
                      style={{
                        backgroundColor: category === cat.id ? cat.color : undefined,
                      }}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-4">
                <h3 className="font-medium text-[var(--text-primary)] mb-3">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {TAGS.slice(0, 12).map(tag => (
                    <button
                      key={tag}
                      onClick={() => {
                        toggleTag(tag);
                        calculateSeoScore();
                      }}
                      className={cn(
                        'px-3 py-1 text-xs rounded-full transition-colors',
                        selectedTags.includes(tag)
                          ? 'bg-[var(--accent-primary)] text-white'
                          : 'bg-[var(--surface-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      )}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}