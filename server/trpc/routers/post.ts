import { router, publicProcedure, subscriptionProcedure } from "../trpc";
import { posts, postCategories, categories } from "@/db/schema";
import { createPostSchema, updatePostSchema } from "@/server/validation/post";
import { generateSlug } from "@/utils/slugify";
import { eq, and, sql, like, or } from "drizzle-orm";
import { z } from "zod";
import { observable } from "@trpc/server/observable";

export const postRouter = router({
  create: publicProcedure.input(createPostSchema).mutation(async ({ ctx, input }) => {
    const slug = generateSlug(input.title);
    const postData = { title: input.title, content: input.content, published: input.published, slug, views: 0 };
    const [post] = await ctx.db.insert(posts).values(postData).returning();
    if (input.categories?.length) {
      await ctx.db.insert(postCategories).values(input.categories.map(id => ({ postId: post.id, categoryId: id })));
    }
    return post;
  }),
  update: publicProcedure.input(updatePostSchema).mutation(async ({ ctx, input }) => {
    const { id, categories: categoryIds, ...updateData } = input;
    if (updateData.title) {
      (updateData as any).slug = generateSlug(updateData.title);
    }
    let post;
    if (Object.keys(updateData).length > 0) {
      [post] = await ctx.db.update(posts).set(updateData).where(eq(posts.id, id)).returning();
    } else {
      [post] = await ctx.db.select().from(posts).where(eq(posts.id, id));
    }
    if (categoryIds !== undefined) {
      await ctx.db.delete(postCategories).where(eq(postCategories.postId, id));
      if (categoryIds && categoryIds.length > 0) {
        await ctx.db.insert(postCategories).values(categoryIds.map(catId => ({ postId: id, categoryId: catId })));
      }
    }
    return post;
  }),
  delete: publicProcedure.input(z.number()).mutation(async ({ ctx, input }) => {
    await ctx.db.delete(postCategories).where(eq(postCategories.postId, input));
    return ctx.db.delete(posts).where(eq(posts.id, input));
  }),
  getAll: publicProcedure.query(async ({ ctx }) => {
    return ctx.db.select({
      id: posts.id,
      title: posts.title,
      content: posts.content,
      slug: posts.slug,
      published: posts.published,
      createdAt: posts.createdAt,
      updatedAt: posts.updatedAt,
      categories: sql`COALESCE(json_agg(json_build_object('id', ${categories.id}, 'name', ${categories.name})) FILTER (WHERE ${categories.id} IS NOT NULL), '[]'::json)`.as('categories')
    })
    .from(posts)
    .leftJoin(postCategories, eq(posts.id, postCategories.postId))
    .leftJoin(categories, eq(postCategories.categoryId, categories.id))
    .groupBy(posts.id);
  }),
  getPublished: publicProcedure.query(async ({ ctx }) => {
    return ctx.db.select({
      id: posts.id,
      title: posts.title,
      content: posts.content,
      slug: posts.slug,
      published: posts.published,
      createdAt: posts.createdAt,
      updatedAt: posts.updatedAt,
      categories: sql`COALESCE(array_agg(${categories.name}) FILTER (WHERE ${categories.name} IS NOT NULL), '{}')`.as('categories')
    })
    .from(posts)
    .leftJoin(postCategories, eq(posts.id, postCategories.postId))
    .leftJoin(categories, eq(postCategories.categoryId, categories.id))
    .where(eq(posts.published, true))
    .groupBy(posts.id);
  }),
  getBySlug: publicProcedure.input(z.string()).query(async ({ ctx, input }) => {
    const result = await ctx.db.select({
      id: posts.id,
      title: posts.title,
      content: posts.content,
      slug: posts.slug,
      published: posts.published,
      views: posts.views,
      createdAt: posts.createdAt,
      updatedAt: posts.updatedAt,
      categories: sql`array_agg(${categories.name})`.as('categories')
    })
    .from(posts)
    .leftJoin(postCategories, eq(posts.id, postCategories.postId))
    .leftJoin(categories, eq(postCategories.categoryId, categories.id))
    .where(eq(posts.slug, input))
    .groupBy(posts.id);
    if (result[0]) {
      await ctx.db.update(posts).set({ views: (result[0].views || 0) + 1 }).where(eq(posts.id, result[0].id));
    }
    return result[0] || null;
  }),
  getByCategory: publicProcedure.input(z.string()).query(async ({ ctx, input }) => {
    return ctx.db.select({
      id: posts.id,
      title: posts.title,
      content: posts.content,
      slug: posts.slug,
      published: posts.published,
      createdAt: posts.createdAt,
      updatedAt: posts.updatedAt,
      categories: sql`array_agg(${categories.name})`.as('categories')
    })
    .from(posts)
    .leftJoin(postCategories, eq(posts.id, postCategories.postId))
    .leftJoin(categories, eq(postCategories.categoryId, categories.id))
    .where(and(eq(posts.published, true), eq(categories.slug, input)))
    .groupBy(posts.id);
  }),
  search: publicProcedure.input(z.string()).query(async ({ ctx, input }) => {
    if (!input.trim()) return [];
    return ctx.db.select({
      id: posts.id,
      title: posts.title,
      content: posts.content,
      slug: posts.slug,
      published: posts.published,
      createdAt: posts.createdAt,
      updatedAt: posts.updatedAt,
      categories: sql`array_agg(${categories.name})`.as('categories')
    })
    .from(posts)
    .leftJoin(postCategories, eq(posts.id, postCategories.postId))
    .leftJoin(categories, eq(postCategories.categoryId, categories.id))
    .where(and(eq(posts.published, true), sql`${posts.title} ILIKE ${`%${input}%`} OR ${posts.content} ILIKE ${`%${input}%`}`))
    .groupBy(posts.id)
    .limit(10);
  }),
  onNewPost: subscriptionProcedure.subscription(() => {
    return observable<{ title: string; slug: string }>((emit) => {
      const onAdd = (data: { title: string; slug: string }) => {
        emit.next(data);
      };
      // In a real app, you'd listen to database changes or use a pub/sub system
      // For demo purposes, we'll emit a test event after 5 seconds
      const timer = setTimeout(() => {
        onAdd({ title: "New Post Published", slug: "new-post-published" });
      }, 5000);
      return () => {
        clearTimeout(timer);
      };
    });
  }),
  onPostStatsUpdate: subscriptionProcedure.input(z.number()).subscription(({ input }) => {
    return observable<{ views: number; wordCount: number; readingTime: number }>((emit) => {
      const onUpdate = (data: { views: number; wordCount: number; readingTime: number }) => {
        emit.next(data);
      };
      // In a real app, you'd listen to database changes for the specific post
      // For demo purposes, we'll emit updated stats every 10 seconds
      const interval = setInterval(() => {
        onUpdate({ views: Math.floor(Math.random() * 100), wordCount: 500, readingTime: 3 });
      }, 10000);
      return () => {
        clearInterval(interval);
      };
    });
  }),

});
