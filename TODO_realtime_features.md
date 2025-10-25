# Real-Time Features Implementation TODO

## Feature 1: Real-time Search Functionality
- [x] Update posts schema: Add views (integer, default 0)
- [x] Run database migration for schema changes
- [x] Create server/trpc/routers/search.ts: New router with search query
- [x] Update server/trpc/routers/post.ts: Add search query
- [x] Create components/SearchBar.tsx: Debounced search component
- [x] Update app/posts/page.tsx: Integrate search bar

## Feature 2: Post Statistics with Real-Time Updates
- [x] Update server/trpc/routers/post.ts: Modify getBySlug to increment views
- [x] Update server/trpc/routers/post.ts: Add subscription for post stats updates
- [x] Update app/posts/[slug]/page.tsx: Display views, word count, reading time
- [x] Update app/posts/[slug]/page.tsx: Subscribe to stats updates

## Feature 3: Real-Time Post Creation Notifications
- [x] Update server/trpc/routers/post.ts: Add subscription for new published posts
- [x] Create components/NotificationToast.tsx: Toast notification component
- [x] Update app/posts/page.tsx: Add notification provider and subscription

## Testing
- [x] Test real-time search with multiple queries
- [x] Test stats updates across browser tabs
- [x] Test notifications for new posts
