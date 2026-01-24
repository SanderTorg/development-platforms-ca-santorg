import { Hono } from "hono";
import { supabase } from "../../db/supabase.js";
import { zValidator } from "@hono/zod-validator";
import { createArticleSchema, paginationSchema } from "./news.schema.js";
import { authMiddleware } from "../../utils/jwt.js";
import type { ArticlesWithUserResponse } from "./news.type.js";

const news = new Hono();

news
  .get("/", zValidator("query", paginationSchema), async (c) => {
    const { page, limit } = c.req.valid("query");

    const from = (page - 1) * limit;
    const to = from + limit - 1;

    const { data, count, error } = await supabase
      .from("articles")
      .select("*, author:users(email, id)", { count: "exact" })
      .order("created_at", { ascending: false })
      .range(from, to);

    if (error) {
      return c.json({ error: error.message }, 500);
    }

    return c.json<ArticlesWithUserResponse>({
      ok: true,
      message: "Fetched articles successfully",
      data: data as any,
      meta: {
        total: count || 0,
        limit,
        skip: from,
      },
    });
  })
  .post(
    "/",
    authMiddleware,
    zValidator("form", createArticleSchema),
    async (c) => {
      const payload = c.get("jwtPayload");
      const userId = payload.sub;
      const { title, body, category } = c.req.valid("form");

      const { data, error } = await supabase
        .from("articles")
        .insert([
          {
            title,
            body,
            submitted_by: userId,
            category: category,
          },
        ])
        .select()
        .single();

      if (error) {
        return c.json({ error: error.message }, 500);
      }

      return c.json({ message: "Article created", article: data }, 201);
    },
  );

export default news;
