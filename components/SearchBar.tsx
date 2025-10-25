"use client";

import { useState, useEffect } from "react";
import { trpc } from "@/lib/trpc";
import { PostCard } from "./PostCard";

interface Post {
  id: number;
  title: string;
  content: string;
  slug: string;
  published: boolean | null;
  createdAt: string | null;
  updatedAt: string | null;
  categories: string[];
}

interface SearchBarProps {
  onResults?: (results: Post[]) => void;
}

export function SearchBar({ onResults }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  // Debounce the search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const { data: searchResults, isLoading } = trpc.post.search.useQuery(debouncedQuery, {
    enabled: debouncedQuery.length > 0,
  });

  useEffect(() => {
    if (searchResults && onResults) {
      const processedResults = searchResults.map(post => ({ ...post, categories: post.categories as string[] }));
      onResults(processedResults);
    }
  }, [searchResults, onResults]);

  return (
    <div className="w-full max-w-md mx-auto mb-8">
      <div className="relative">
        <input
          type="text"
          placeholder="Search posts..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent"
        />
        {isLoading && (
          <div className="absolute right-3 top-3">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
          </div>
        )}
      </div>
      {searchResults && searchResults.length > 0 && (
        <div className="mt-4 bg-gray-800 rounded-lg border border-gray-700 max-h-96 overflow-y-auto">
          {searchResults.map((post) => {
            const processedPost = { ...post, categories: post.categories as string[] };
            return (
              <div key={post.id} className="p-4 border-b border-gray-700 last:border-b-0">
                <PostCard post={processedPost} compact />
              </div>
            );
          })}
        </div>
      )}
      {debouncedQuery && searchResults?.length === 0 && !isLoading && (
        <div className="mt-4 text-center text-gray-400">
          No posts found for "{debouncedQuery}"
        </div>
      )}
    </div>
  );
}
