// app/dashboard/posts/page.tsx
"use client";

import { trpc } from "@/lib/trpc";
import { useState } from "react";
import Loader from "@/components/Loader";
import { PostForm } from "@/components/PostForm";

export default function DashboardPostsPage() {
  const [editingPost, setEditingPost] = useState<{
    id: number;
    title: string;
    content: string;
    published: boolean;
    categories?: number[];
  } | null>(null);
  const [showForm, setShowForm] = useState(false);
  const postsQuery = trpc.post.getAll.useQuery();
  const deleteMutation = trpc.post.delete.useMutation({
    onSuccess: () => postsQuery.refetch(),
  });

  if (postsQuery.isLoading) return (
    <div className="min-h-screen bg-black flex items-center justify-center pt-16">
      <Loader />
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white p-6 pt-24">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-white">Manage Posts</h1>
          <button
            onClick={() => {
              setEditingPost(null);
              setShowForm(true);
            }}
            className="bg-white text-black px-6 py-3 font-semibold hover:bg-white/90 transition-all duration-300"
          >
            New Post
          </button>
        </div>

        {showForm && (
          <div className="glass-card p-6 border border-white/10">
            <h2 className="text-xl font-semibold mb-6 text-white">
              {editingPost ? "Edit Post" : "Create New Post"}
            </h2>
            <PostForm
              post={editingPost}
              onSuccess={() => {
                setShowForm(false);
                setEditingPost(null);
                postsQuery.refetch();
              }}
            />
            <button
              onClick={() => {
                setShowForm(false);
                setEditingPost(null);
              }}
              className="mt-6 text-white/60 hover:text-white transition-colors"
            >
              Cancel
            </button>
          </div>
        )}

        <div className="space-y-4">
          {postsQuery.data?.map((post) => (
            <div key={post.id} className="glass-card p-6 border border-white/10">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h2 className="font-semibold text-xl text-white mb-2">{post.title}</h2>
                  <p className="text-white/60 text-sm mb-4">{post.content.slice(0, 100)}...</p>
                  <div className="flex items-center space-x-4">
                    <span className={`px-3 py-1 text-xs border ${
                      post.published
                        ? 'bg-green-500/20 text-green-300 border-green-500/30'
                        : 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30'
                    }`}>
                      {post.published ? 'Published' : 'Draft'}
                    </span>
                    {Array.isArray(post.categories) && post.categories.length > 0 && (
                      <div className="flex gap-2">
                        {post.categories.map((cat) => (
                          <span key={cat.id} className="px-3 py-1 bg-white/10 text-white/70 border border-white/20 text-xs">
                            {cat.name}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex space-x-3 ml-6">
                  <button
                    onClick={() => {
                      setEditingPost({
                        id: post.id,
                        title: post.title,
                        content: post.content,
                        published: post.published ?? false,
                        categories: Array.isArray(post.categories) ? post.categories.map((cat: { id: number }) => cat.id) : [],
                      });
                      setShowForm(true);
                    }}
                    className="bg-white/10 text-white px-4 py-2 border border-white/20 text-sm hover:bg-white/20 transition-all duration-300"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteMutation.mutate(post.id)}
                    className="bg-red-500/20 text-red-300 px-4 py-2 border border-red-500/30 text-sm hover:bg-red-500/30 transition-all duration-300"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
