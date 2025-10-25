"use client";

import { trpc } from "@/lib/trpc";
import { PostCard } from "@/components/PostCard";
import { useBlogStore } from "@/lib/store";
import { CategoryFilter } from "@/components/CategoryFilter";
import { SearchBar } from "@/components/SearchBar";
import { NotificationToast } from "@/components/NotificationToast";
import Loader from "@/components/Loader";
import { useState, useEffect } from "react";

interface Post {
  id: number;
  title: string;
  content: string;
  slug: string;
  published: boolean | null;
  createdAt: string | null;
  updatedAt: string | null;
  categories?: string[];
}

export default function PostsPage() {
  const { selectedCategory } = useBlogStore();
  const postsQuery = trpc.post.getPublished.useQuery();
  const categoriesQuery = trpc.category.getAll.useQuery();
  const [searchResults, setSearchResults] = useState<Post[]>([]);
  const [notification, setNotification] = useState<string | null>(null);

  // Subscribe to new post notifications
  trpc.post.onNewPost.useSubscription(undefined, {
    onData: (data) => {
      setNotification("A new post has been published!");
    },
  });

  if (postsQuery.isLoading) return (
    <div className="min-h-screen bg-black flex items-center justify-center pt-16">
      <Loader />
    </div>
  );
  if (postsQuery.isError) return (
    <div className="min-h-screen bg-black flex items-center justify-center pt-16">
      <div className="text-white text-xl">Error loading stories</div>
    </div>
  );

  const processedPosts = (postsQuery.data || []).map(post => ({ ...post, categories: post.categories as string[] }));
  const processedSearchResults = searchResults.map(post => ({ ...post, categories: post.categories as string[] }));
  const basePosts = searchResults.length > 0 ? processedSearchResults : processedPosts;
  const filtered = selectedCategory
    ? basePosts.filter((p) => p.categories && p.categories.includes(selectedCategory))
    : basePosts;

  return (
    <div className="min-h-screen bg-black text-white pt-16">
      <div className="max-w-6xl mx-auto py-16 px-6">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">
            Stories
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Discover compelling narratives, insightful perspectives, and creative expressions from our community.
          </p>
        </div>

        <SearchBar onResults={setSearchResults} />

        <CategoryFilter categories={categoriesQuery.data || []} />

        {filtered?.length === 0 ? (
          <div className="glass-card text-center py-16 max-w-md mx-auto border border-white/10">
            <div className="text-6xl mb-4">📝</div>
            <h3 className="text-2xl font-semibold text-white mb-2">No stories found</h3>
            <p className="text-white/60">Try selecting a different category or check back later.</p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered?.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}

        {notification && (
          <NotificationToast
            message={notification}
            onClose={() => setNotification(null)}
          />
        )}
      </div>
    </div>
  );
}
