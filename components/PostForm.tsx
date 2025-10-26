"use client";

import { trpc } from "@/lib/trpc";
import { useState, useEffect } from "react";

interface PostFormProps {
  post?: {
    id: number;
    title: string;
    content: string;
    published: boolean;
    categories?: number[];
  } | null;
  onSuccess?: () => void;
}

export function PostForm({ post, onSuccess }: PostFormProps) {
  const [title, setTitle] = useState(post?.title || "");
  const [content, setContent] = useState(post?.content || "");
  const [published, setPublished] = useState(post?.published || false);
  const [selectedCategories, setSelectedCategories] = useState<number[]>(post?.categories || []);
  const [error, setError] = useState("");

  const categoriesQuery = trpc.category.getAll.useQuery();
  const createMutation = trpc.post.create.useMutation({
    onSuccess: () => {
      onSuccess?.();
      if (!post) {
        setTitle("");
        setContent("");
        setPublished(false);
        setSelectedCategories([]);
      }
    },
    onError: (error) => {
      setError(error.message || "Failed to create post");
    },
  });
  const updateMutation = trpc.post.update.useMutation({
    onSuccess: onSuccess,
    onError: (error) => {
      setError(error.message || "Failed to update post");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (trimmedTitle.length < 3) {
      setError("Title must be at least 3 characters");
      return;
    }
    if (trimmedContent.length < 10) {
      setError("Content must be at least 10 characters");
      return;
    }

    const data: any = { title: trimmedTitle, content: trimmedContent };
    if (published) data.published = published;
    if (selectedCategories.length > 0) data.categories = selectedCategories;

    if (post) {
      updateMutation.mutate({ ...data, id: post.id });
    } else {
      createMutation.mutate(data);
    }
  };

  const toggleCategory = (categoryId: number) => {
    setSelectedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-500/20 border border-red-500/30 text-red-300 px-4 py-3">
          {error}
        </div>
      )}
      <div>
        <label className="block text-sm font-medium text-white mb-3">Story Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full bg-transparent border border-white/20 text-white placeholder-gray-500 px-4 py-3 focus:border-white/40 focus:outline-none transition-colors"
          placeholder="Enter your story title..."
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-white mb-3">Content</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={15}
          className="w-full bg-transparent border border-white/20 text-white placeholder-gray-500 px-4 py-3 focus:border-white/40 focus:outline-none transition-colors resize-none"
          placeholder="Write your story here... (Markdown supported)"
          required
        />
        <p className="text-sm text-gray-400 mt-2">Supports Markdown formatting for rich text content.</p>
      </div>

      <div className="flex items-center space-x-3">
        <input
          id="published"
          type="checkbox"
          checked={published}
          onChange={(e) => setPublished(e.target.checked)}
          className="w-4 h-4 text-white bg-transparent border border-white/30 focus:ring-white/50 focus:ring-2"
        />
        <label htmlFor="published" className="text-white font-medium text-sm">
          Publish immediately
        </label>
      </div>

      <div>
        <label className="block text-sm font-medium text-white mb-3">Categories</label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {categoriesQuery.data?.map((category) => (
            <label key={category.id} className="flex items-center space-x-3 p-3 bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
              <input
                type="checkbox"
                checked={selectedCategories.includes(category.id)}
                onChange={() => toggleCategory(category.id)}
                className="w-4 h-4 text-white bg-transparent border border-white/30 focus:ring-white/50 focus:ring-2"
              />
              <span className="text-gray-300 font-medium text-sm">{category.name}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="pt-6">
        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-white text-black font-medium py-3 px-6 border border-white hover:bg-black hover:text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {post ? "Updating..." : "Creating..."}
            </span>
          ) : (
            <>{post ? "Update Story" : "Create Story"}</>
          )}
        </button>
      </div>
    </form>
  );
}
