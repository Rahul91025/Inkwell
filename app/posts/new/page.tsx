"use client";

import { trpc } from "@/lib/trpc";
import { useRouter } from "next/navigation";
import { PostForm } from "@/components/PostForm";

export default function NewPostPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-black text-white pt-16">
      <div className="max-w-4xl mx-auto py-16 px-4 sm:px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Create New Story
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Share your thoughts, insights, and stories with our community. Let your creativity flow.
          </p>
        </div>

        <div className="glass-card p-8 md:p-12 border border-white/10">
          <PostForm
            onSuccess={() => router.push("/posts")}
          />
        </div>
      </div>
    </div>
  );
}
