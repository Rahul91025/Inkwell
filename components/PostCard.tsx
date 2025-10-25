import Link from "next/link";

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

export const PostCard = ({ post, compact = false }: { post: Post; compact?: boolean }) => (
  <Link href={`/posts/${post.slug}`}>
    <div className="glass-card p-6 group border border-white/10">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h2 className="font-bold text-xl text-white mb-2 group-hover:text-white transition-colors">
            {post.title}
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
            {post.content.slice(0, 150)}...
          </p>
        </div>
      </div>
      <div className="flex items-center justify-between text-xs text-gray-500">
        <span className="bg-white/10 text-gray-300 px-3 py-1 border border-white/20">
          {post.published ? 'Published' : 'Draft'}
        </span>
        <span className="text-gray-400">
          {post.createdAt ? new Date(post.createdAt).toLocaleDateString() : 'Unknown'}
        </span>
      </div>
    </div>
  </Link>
);
