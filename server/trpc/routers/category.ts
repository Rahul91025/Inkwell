// server/trpc/routers/category.ts
import { router, publicProcedure } from "../trpc";
import { categories } from "@/db/schema";
import { createCategorySchema, updateCategorySchema } from "@/server/validation/category";
import { generateSlug } from "@/utils/slugify";
import { eq } from "drizzle-orm";
import { z } from "zod";

export const categoryRouter = router({
  create: publicProcedure.input(createCategorySchema).mutation(async ({ ctx, input }) => {
    const slug = generateSlug(input.name);
    return ctx.db.insert(categories).values({ ...input, slug }).returning();
  }),
  update: publicProcedure.input(updateCategorySchema).mutation(async ({ ctx, input }) => {
    const { id, name, description } = input;
    const updateData: { name?: string; slug?: string; description?: string } = {};
    if (name) {
      updateData.name = name;
      updateData.slug = generateSlug(name);
    }
    if (description !== undefined) {
      updateData.description = description;
    }
    return ctx.db.update(categories).set(updateData).where(eq(categories.id, id)).returning();
  }),
  delete: publicProcedure.input(z.number()).mutation(async ({ ctx, input }) => {
    return ctx.db.delete(categories).where(eq(categories.id, input));
  }),
  getAll: publicProcedure.query(({ ctx }) => ctx.db.select().from(categories)),
});
