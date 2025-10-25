// components/CategoryForm.tsx
"use client";

import { trpc } from "@/lib/trpc";
import { useState } from "react";

interface CategoryFormProps {
  category?: {
    id: number;
    name: string;
    description?: string;
  };
  onSuccess?: () => void;
}

export function CategoryForm({ category, onSuccess }: CategoryFormProps) {
  const [name, setName] = useState(category?.name || "");
  const [description, setDescription] = useState(category?.description || "");

  const createMutation = trpc.category.create.useMutation({
    onSuccess: () => {
      onSuccess?.();
      if (!category) {
        setName("");
        setDescription("");
      }
    },
  });
  const updateMutation = trpc.category.update.useMutation({
    onSuccess: onSuccess,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = { name, description };

    if (category) {
      updateMutation.mutate({ ...data, id: category.id });
    } else {
      createMutation.mutate(data);
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-white mb-2">Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full bg-transparent border border-white/20 text-white placeholder-gray-500 px-4 py-3 focus:border-white/40 focus:outline-none transition-colors"
          placeholder="Enter category name"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-white mb-2">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="w-full bg-transparent border border-white/20 text-white placeholder-gray-500 px-4 py-3 focus:border-white/40 focus:outline-none transition-colors resize-none"
          placeholder="Enter category description (optional)"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full bg-white text-black font-medium py-3 px-6 border border-white hover:bg-black hover:text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPending ? "Saving..." : category ? "Update Category" : "Create Category"}
      </button>
    </form>
  );
}
