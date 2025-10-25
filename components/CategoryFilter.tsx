"use client";

import { useBlogStore } from "@/lib/store";

export const CategoryFilter = ({ categories }: any) => {
  const { selectedCategory, setCategory } = useBlogStore();

  return (
    <div className="mb-8">
      <h3 className="text-xl font-semibold mb-4 text-white">Filter by Category</h3>
      <div className="flex flex-wrap gap-3">
        <button
          className={`px-6 py-3 rounded-full border-2 transition-all duration-300 transform hover:scale-105 ${
            !selectedCategory
              ? "bg-white text-black border-white shadow-lg"
              : "bg-gray-800 text-gray-300 border-gray-600 hover:bg-gray-700 hover:border-gray-500"
          }`}
          onClick={() => setCategory(null)}
        >
          All Stories
        </button>
        {categories.map((cat: any) => (
          <button
            key={cat.id}
            className={`px-6 py-3 rounded-full border-2 transition-all duration-300 transform hover:scale-105 ${
              selectedCategory === cat.slug
                ? "bg-gradient-to-r from-gray-600 to-gray-500 text-white border-gray-400 shadow-lg"
                : "bg-gray-800 text-gray-300 border-gray-600 hover:bg-gray-700 hover:border-gray-500"
            }`}
            onClick={() => setCategory(cat.slug)}
          >
            {cat.name}
          </button>
        ))}
      </div>
    </div>
  );
};
