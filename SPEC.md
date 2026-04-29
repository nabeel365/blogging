# Lumina - Premium Intelligent Blogging Platform

## Project Overview

**Project Name:** Lumina
**Type:** Full-stack Web Application (Next.js)
**Core Functionality:** An intelligent, immersive blogging platform that combines dynamic content creation with personalized reader experiences, featuring AI-powered interactions, gamification, and modern design.
**Target Users:** Content creators, readers, and thought leaders seeking a premium publishing and reading experience.

---

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Rich Text Editor:** TipTap
- **Backend:** Firebase (Firestore + Auth)
- **Icons:** Lucide React
- **State Management:** React Context + useState

---

## UI/UX Specification

### Color Palette

#### Light Mode
| Role | Color | Hex |
|------|-------|-----|
| Background | Off-white | `#FAFAFA` |
| Surface | Pure white | `#FFFFFF` |
| Surface Elevated | Soft white | `#F8F9FA` |
| Text Primary | Charcoal | `#1A1A2E` |
| Text Secondary | Slate | `#64748B` |
| Text Muted | Light slate | `#94A3B8` |
| Accent Primary | Deep indigo | `#4F46E5` |
| Accent Secondary | Violet | `#7C3AED` |
| Accent Warm | Coral | `#F97316` |
| Border | Light grey | `#E2E8F0` |
| Success | Emerald | `#10B981` |
| Warning | Amber | `#F59E0B` |
| Error | Rose | `#EF4444` |

#### Dark Mode
| Role | Color | Hex |
|------|-------|-----|
| Background | Deep navy | `#0A0A0F` |
| Surface | Dark slate | `#121218` |
| Surface Elevated | Charcoal | `#1A1A24` |
| Text Primary | Off-white | `#F1F5F9` |
| Text Secondary | Light grey | `#CBD5E1` |
| Text Muted | Slate | `#64748B` |
| Accent Primary | Bright indigo | `#818CF8` |
| Accent Secondary | Lavender | `#A78BFA` |
| Accent Warm | Warm orange | `#FB923C` |
| Border | Dark border | `#2D2D3A` |

### Typography

- **Headings:** `Playfair Display` (serif) - elegant, editorial feel
- **Body:** `DM Sans` (sans-serif) - clean, modern readability
- **Code/Mono:** `JetBrains Mono` - technical content

| Element | Font | Size | Weight |
|---------|------|------|--------|
| H1 | Playfair Display | 48px / 3rem | 700 |
| H2 | Playfair Display | 36px / 2.25rem | 600 |
| H3 | Playfair Display | 28px / 1.75rem | 600 |
| H4 | DM Sans | 22px / 1.375rem | 600 |
| Body Large | DM Sans | 18px / 1.125rem | 400 |
| Body | DM Sans | 16px / 1rem | 400 |
| Body Small | DM Sans | 14px / 0.875rem | 400 |
| Caption | DM Sans | 12px / 0.75rem | 500 |

### Spacing System

- Base unit: 4px
- Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128

### Layout Structure

#### Global Layout
- Max content width: 1280px
- Reading width: 720px (optimal line length)
- Sidebar width: 280px
- Navigation height: 72px

#### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Visual Effects

- **Shadows:**
  - Subtle: `0 1px 3px rgba(0,0,0,0.08)`
  - Medium: `0 4px 12px rgba(0,0,0,0.1)`
  - Elevated: `0 8px 24px rgba(0,0,0,0.12)`
  - Glow: `0 0 40px rgba(79,70,229,0.15)`

- **Border Radius:**
  - Small: 6px
  - Medium: 12px
  - Large: 16px
  - Full: 9999px

- **Transitions:**
  - Fast: 150ms ease
  - Normal: 250ms ease
  - Slow: 400ms ease-out

- **Glassmorphism:**
  - Background: rgba(255,255,255,0.8)
  - Backdrop blur: 12px
  - Border: 1px solid rgba(255,255,255,0.2)

---

## Page Structure

### 1. Landing / Home Page (`/`)

**Sections:**
- Navigation bar (sticky, glassmorphism)
- Hero section with animated text
- Featured articles carousel
- "For You" personalized feed
- Trending topics
- Recent series
- Newsletter signup
- Footer

### 2. Article Page (`/article/[slug]`)

**Layout:**
- Progress bar (top)
- Sticky table of contents (left sidebar)
- Article content (center, max 720px)
- AI Companion panel (right sidebar, collapsible)
- Comments section (bottom)

**Features:**
- Reading mode toggle (Full/Summary/Bullet)
- Audio narration button
- Story mode (scroll animations)
- Highlight & note tool
- Share buttons
- Bookmark button
- Series progress indicator

### 3. Editor Page (`/editor` & `/editor/[id]`)

**Layout:**
- Minimal toolbar (top)
- Distraction-free writing area (center)
- Side panel for settings (right)

**Features:**
- Rich text editor (TipTap)
- Image upload
- Code blocks with syntax highlighting
- SEO analysis panel
- Preview mode
- Publish/Draft controls

### 4. Profile / Dashboard (`/dashboard`)

**Sections:**
- Reading stats (time, streaks, articles)
- Achievement badges
- Bookmarks
- Notes & highlights
- Reading list
- Writing analytics

### 5. Series Page (`/series/[slug]`)

**Layout:**
- Series header (title, description, progress)
- Episode list
- Progress tracker

### 6. Explore Page (`/explore`)

**Features:**
- Topic filters
- Visual grid of articles
- Search with filters
- Tag cloud

---

## Component Specification

### Navigation Component
- Logo (left)
- Main nav links (center): Home, Explore, Series, Write
- Actions (right): Search icon, Theme toggle, Profile/Auth
- Glassmorphism effect on scroll

### Article Card Component
- Featured image (16:9 ratio)
- Category tag
- Title (H3)
- Excerpt (2 lines max)
- Author avatar + name
- Read time + date
- Hover: subtle lift + shadow

### Rich Text Editor Component
- Toolbar: Bold, Italic, Underline, Strike
- Headings: H1-H4
- Lists: Bullet, Numbered, Task
- Quote, Code block, Image
- Link, Divider
- Undo/Redo

### AI Companion Component
- Chat interface (right sidebar)
- Input field + send button
- Message bubbles
- Suggested prompts
- Summary, Explain, Examples, Takeaways buttons

### Reading Progress Component
- Horizontal bar at top
- Percentage indicator
- Chapter markers

### Comment Component
- Threaded replies
- Highlight text feature
- Reactions (like, love, insightful, question)
- User avatar + name + timestamp

### Gamification Components
- Points display
- Level progress bar
- Badge icons
- Streak counter

---

## Functionality Specification

### 1. Authentication System
- Sign up / Sign in (email + password)
- Google OAuth
- Profile management
- Session handling via Firebase Auth

### 2. Blog Creation System
- Create new article
- Edit existing article
- Rich text editing with TipTap
- Image upload to Firebase Storage
- Draft auto-save (localStorage + Firestore)
- Publish/Unpublish toggle
- SEO metadata (title, description, tags)

### 3. AI Reading Companion
- Chat with current article
- Ask for summary
- Explain concepts
- Generate key takeaways
- Context-aware responses (mock AI for demo)

### 4. Multi-Format Content
- Full article view
- Summary view (auto-generated excerpt)
- Bullet points view
- Text-to-speech (Web Speech API)

### 5. Story Mode
- Scroll-triggered animations
- Section fade-ins
- Parallax effects
- Progress indicators

### 6. Smart Knowledge Linking
- Text selection triggers popup
- Definition tooltips
- Related articles suggestions

### 7. Personalized Homepage
- "For You" feed algorithm (mock)
- Recently viewed
- Topic preferences
- Trending articles

### 8. Recommendation Engine
- "Read Next" suggestions
- Based on current article tags
- Based on reading history

### 9. Visual Search / Explore
- Filter by category
- Filter by tags
- Search with autocomplete
- Grid/List view toggle

### 10. Advanced Comments
- Create comment
- Reply to comment (threaded)
- Highlight text and comment
- Reactions
- Edit/Delete own comments

### 11. Gamification System
- Points: +10 per article read, +5 per comment, +20 per share
- Levels: Reader (0-100), Thinker (101-500), Expert (501-1000), Master (1000+)
- Badges: First Read, Weekly Streak, Top Commenter, etc.

### 12. Reading Dashboard
- Total reading time
- Current streak
- Articles completed
- Topics explored
- Achievements

### 13. Series System
- Create series
- Add articles to series
- Track progress
- Sequential reading

### 14. Notes & Highlights
- Select text to highlight
- Add note to highlight
- View all highlights
- Export highlights

### 15. AI Writing Assistant
- Headline suggestions
- SEO score
- Readability score
- Improvement tips

### 16. Blog Analytics (Demo)
- Views count
- Read time average
- Engagement rate
- Top articles

### 17. Additional Features
- Newsletter signup
- Bookmark articles
- Social share
- Dark/Light mode
- Responsive design

---

## Data Models (Firestore)

### Users Collection
```javascript
{
  uid: string,
  email: string,
  displayName: string,
  photoURL: string,
  bio: string,
  points: number,
  level: string,
  badges: string[],
  readingStreak: number,
  totalReadingTime: number,
  createdAt: timestamp,
  preferences: {
    favoriteTopics: string[],
    darkMode: boolean
  }
}
```

### Articles Collection
```javascript
{
  id: string,
  title: string,
  slug: string,
  content: JSON (TipTap),
  excerpt: string,
  coverImage: string,
  authorId: string,
  author: { name, avatar },
  category: string,
  tags: string[],
  seriesId: string | null,
  seriesOrder: number | null,
  status: 'draft' | 'published',
  publishedAt: timestamp,
  createdAt: timestamp,
  updatedAt: timestamp,
  readTime: number,
  views: number,
  likes: number,
  seo: {
    title: string,
    description: string
  }
}
```

### Comments Collection
```javascript
{
  id: string,
  articleId: string,
  userId: string,
  user: { name, avatar },
  content: string,
  highlightText: string | null,
  highlightRange: { start, end } | null,
  parentId: string | null,
  reactions: { like: number, love: number, insightful: number },
  createdAt: timestamp
}
```

### Series Collection
```javascript
{
  id: string,
  title: string,
  slug: string,
  description: string,
  coverImage: string,
  authorId: string,
  articles: string[],
  createdAt: timestamp
}
```

### Highlights Collection
```javascript
{
  id: string,
  articleId: string,
  userId: string,
  text: string,
  note: string | null,
  range: { start, end },
  createdAt: timestamp
}
```

---

## Acceptance Criteria

### Visual Checkpoints
- [ ] Navigation is sticky with glassmorphism effect
- [ ] Theme toggle switches between light/dark smoothly
- [ ] Article cards have hover lift animation
- [ ] Typography uses Playfair Display for headings, DM Sans for body
- [ ] Color palette matches specification exactly
- [ ] Responsive design works on mobile, tablet, desktop
- [ ] Animations are smooth (60fps)

### Functional Checkpoints
- [ ] User can sign up/sign in
- [ ] User can create, edit, publish articles
- [ ] Rich text editor supports all specified formatting
- [ ] AI Companion responds to queries about the article
- [ ] Reading mode toggle works (Full/Summary/Bullet/Audio)
- [ ] Story mode shows scroll animations
- [ ] Comments can be created and threaded
- [ ] Highlights and notes can be created
- [ ] Gamification displays points and levels
- [ ] Dashboard shows reading stats
- [ ] Series pages show progress
- [ ] Search and filters work
- [ ] Bookmarks can be added/removed
- [ ] Newsletter signup works

### Performance Checkpoints
- [ ] Page load under 3 seconds
- [ ] Smooth scrolling
- [ ] No layout shifts
- [ ] Images optimized

---

## File Structure

```
/blogging
├── public/
│   └── images/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── article/
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── editor/
│   │   │   ├── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── series/
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── explore/
│   │   │   └── page.tsx
│   │   └── api/
│   │       └── [...path]/
│   ├── components/
│   │   ├── layout/
│   │   ├── ui/
│   │   ├── editor/
│   │   ├── article/
│   │   ├── ai/
│   │   ├── comments/
│   │   └── dashboard/
│   ├── lib/
│   │   ├── firebase.ts
│   │   ├── utils.ts
│   │   └── constants.ts
│   ├── hooks/
│   ├── context/
│   └── types/
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```