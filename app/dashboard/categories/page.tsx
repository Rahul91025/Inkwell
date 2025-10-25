// app/dashboard/categories/page.tsx
"use client";

import { trpc } from "@/lib/trpc";
import { useState } from "react";
import Loader from "@/components/Loader";
import { CategoryForm } from "@/components/CategoryForm";

export default function DashboardCategoriesPage() {
  const [editingCategory, setEditingCategory] = useState<any>(null);
  const [showForm, setShowForm] = useState(false);
  const categoriesQuery = trpc.category.getAll.useQuery();
  const deleteMutation = trpc.category.delete.useMutation({
    onSuccess: () => categoriesQuery.refetch(),
  });

  if (categoriesQuery.isLoading) return <Loader />;

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Manage Categories</h1>
        <button
          onClick={() => {
            setEditingCategory(null);
            setShowForm(true);
          }}
          className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
        >
          New Category
        </button>
      </div>

      {showForm && (
        <div className="border p-4 rounded bg-gray-50">
          <h2 className="text-lg font-semibold mb-4">
            {editingCategory ? "Edit Category" : "Create New Category"}
          </h2>
          <CategoryForm
            category={editingCategory}
            onSuccess={() => {
              setShowForm(false);
              setEditingCategory(null);
              categoriesQuery.refetch();
            }}
          />
          <button
            onClick={() => {
              setShowForm(false);
              setEditingCategory(null);
            }}
            className="mt-4 text-gray-600 hover:text-gray-800"
          >
            Cancel
          </button>
        </div>
      )}

      <div className="space-y-4">
        {categoriesQuery.data?.map((category) => (
          <div key={category.id} className="border p-4 rounded">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="font-semibold">{category.name}</h2>
                <p className="text-sm text-gray-600">{category.description}</p>
              </div>
              <div className="space-x-2">
                <button
                  onClick={() => {
                    setEditingCategory(category);
                    setShowForm(true);
                  }}
                  className="px-3 py-1 bg-blue-500 text-white rounded text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteMutation.mutate(category.id)}
                  className="px-3 py-1 bg-red-500 text-white rounded text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
