# StreamVibe

## Current State
New project. Empty backend and frontend scaffolding.

## Requested Changes (Diff)

### Add
- Full video streaming SPA inspired by YouTube + Netflix
- Dark mode premium UI with gold accent hover effects
- Homepage with sidebar nav (Home, Trending, Subscriptions, Library)
- Header with logo, search bar (live filtering), upload button, profile avatar
- Category filter chips (All, Movies, Web Series, Shorts, Trending, Gaming, Music, etc.)
- Trending videos grid (thumbnail, duration badge, title, channel avatar, views, age)
- Video player page: large player, title, like/dislike, description, comments, suggested sidebar
- Upload video modal (frontend demo)
- Auto-play next video logic
- Responsive design (mobile + desktop)
- Smooth animations and hover effects
- Fake JSON video data (20+ videos with metadata)

### Modify
- Backend: minimal actor (no real data needed, all data is frontend mock JSON)

### Remove
- Nothing

## Implementation Plan
1. Mock video data (20+ videos) as a TypeScript const in frontend
2. App shell: sidebar + header layout
3. Homepage route: category chips + video grid
4. Video player route: player + info + comments + suggested
5. Search filtering across mock data
6. Upload modal (demo UI)
7. Responsive breakpoints
8. Animations and hover effects
