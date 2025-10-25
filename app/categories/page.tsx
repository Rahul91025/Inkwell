// app/categories/page.tsx
"use client";

import { trpc } from "@/lib/trpc";
import { CategoryForm } from "@/components/CategoryForm";
import { NotificationToast } from "@/components/NotificationToast";
import { useState } from "react";
import Link from "next/link";

export default function CategoriesPage() {
  const utils = trpc.useUtils();
  const categories = trpc.category.getAll.useQuery();
  const [notification, setNotification] = useState<string | null>(null);

  const handleSuccess = () => {
    utils.category.getAll.invalidate();
    setNotification("Category created successfully!");
  };

  return (
    <div className="min-h-screen bg-black text-white pt-16">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"></div>
        <div className="relative max-w-6xl mx-auto py-16 sm:py-24 px-4 sm:px-6 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white">
            Categories
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-white/70 mb-12 max-w-3xl mx-auto leading-relaxed">
            Explore our curated collection of topics. Each category represents a unique perspective and collection of stories waiting to be discovered.
          </p>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="max-w-6xl mx-auto py-16 px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {categories.data?.map((c) => (
            <Link
              key={c.id}
              href={`/posts?category=${c.slug}`}
              className="group glass-card p-6 sm:p-8 border border-white/10 transition-all duration-300 hover:bg-white/5"
            >
              <div className="text-center">
                <div className="text-3xl sm:text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  📁
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-white group-hover:text-white/90 transition-colors">
                  {c.name}
                </h3>
                <p className="text-white/60 text-sm sm:text-base leading-relaxed group-hover:text-white/70 transition-colors">
                  {c.description || "Discover stories in this category"}
                </p>
                <div className="mt-4 text-xs text-white/50 bg-white/10 px-3 py-1 border border-white/20">
                  {c.slug}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Management Section */}
        <div className="glass-card p-6 sm:p-8 border border-white/10">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-white">
              Category Management
            </h2>
            <p className="text-white/60 text-base sm:text-lg">
              Create and manage categories to organize your content
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <CategoryForm
              onSuccess={handleSuccess}
            />
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-black py-12 sm:py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-white">
            Ready to Share Your Story?
          </h2>
          <p className="text-white/60 text-base sm:text-lg mb-8 max-w-2xl mx-auto">
            Join our community of writers and start publishing in these categories.
          </p>
          <Link
            href="/posts/new"
            className="bg-white text-black px-6 sm:px-8 py-3 sm:py-4 font-semibold text-base sm:text-lg hover:bg-white/90 transition-all duration-300"
          >
            Start Writing
          </Link>
        </div>
      </div>

      {notification && (
        <NotificationToast
          message={notification}
          onClose={() => setNotification(null)}
        />
      )}
    </div>
  );
}
