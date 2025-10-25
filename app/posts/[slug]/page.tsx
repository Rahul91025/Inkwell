"use client";

import { trpc } from "@/lib/trpc";
import { notFound } from "next/navigation";
import Loader from "@/components/Loader";
import ReactMarkdown from "react-markdown";
import { use, useState, useEffect } from "react";

export default function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { data, isLoading } = trpc.post.getBySlug.useQuery(slug);
  const [liveStats, setLiveStats] = useState<{ views: number; wordCount: number; readingTime: number } | null>(null);

  const views = liveStats?.views || data?.views || 0;
  const wordCount = liveStats?.wordCount || (data ? data.content.split(/\s+/).length : 0);
  const readingTime = liveStats?.readingTime || (data ? Math.ceil(wordCount / 200) : 0); // Average reading speed: 200 words per minute

  // Subscribe to post stats updates
  trpc.post.onPostStatsUpdate.useSubscription(data?.id || 0, {
    enabled: !!data?.id,
    onData: (stats) => {
      setLiveStats(stats);
    },
  });

  if (isLoading) return (
    <div className="min-h-screen bg-black flex items-center justify-center pt-16">
      <Loader />
    </div>
  );
  if (!data) return notFound();

  return (
    <div className="min-h-screen bg-black text-white pt-16">
      <article className="max-w-4xl mx-auto py-16 px-4 sm:px-6">
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white leading-tight">
            {data.title}
          </h1>
          <div className="flex items-center justify-center gap-4 text-white/60 text-sm flex-wrap">
            <span className="bg-white/10 px-3 py-1 border border-white/20">
              {data.published ? 'Published' : 'Draft'}
            </span>
            <span>•</span>
            <span>{data.createdAt ? new Date(data.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            }) : 'Date not available'}</span>
            <span>•</span>
            <span>{views} views</span>
            <span>•</span>
            <span>{wordCount} words</span>
            <span>•</span>
            <span>{readingTime} min read</span>
            {Array.isArray(data.categories) && data.categories.length > 0 && (
              <>
                <span>•</span>
                <div className="flex gap-2">
                  {data.categories.map((cat: string, index: number) => (
                    <span key={index} className="bg-white/10 text-white/70 px-3 py-1 border border-white/20 text-xs">
                      {cat}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
        </header>

        <div className="prose prose-lg prose-invert max-w-none">
          <div className="glass-card p-8 md:p-12 border border-white/10">
            <ReactMarkdown
              components={{
                h1: ({ children }) => <h1 className="text-3xl font-bold mb-6 text-white">{children}</h1>,
                h2: ({ children }) => <h2 className="text-2xl font-bold mb-4 text-white mt-8">{children}</h2>,
                h3: ({ children }) => <h3 className="text-xl font-semibold mb-3 text-white mt-6">{children}</h3>,
                p: ({ children }) => <p className="text-white/80 leading-relaxed mb-4">{children}</p>,
                ul: ({ children }) => <ul className="text-white/80 mb-4 ml-6 list-disc">{children}</ul>,
                ol: ({ children }) => <ol className="text-white/80 mb-4 ml-6 list-decimal">{children}</ol>,
                li: ({ children }) => <li className="mb-2">{children}</li>,
                blockquote: ({ children }) => (
                  <blockquote className="border-l-4 border-white/30 pl-6 italic text-white/60 my-6">
                    {children}
                  </blockquote>
                ),
                code: ({ children }) => (
                  <code className="bg-black text-white px-2 py-1 border border-white/20 text-sm">
                    {children}
                  </code>
                ),
                pre: ({ children }) => (
                  <pre className="bg-black p-4 border border-white/20 overflow-x-auto my-6">
                    {children}
                  </pre>
                ),
              }}
            >
              {data.content}
            </ReactMarkdown>
          </div>
        </div>
      </article>
    </div>
  );
}
