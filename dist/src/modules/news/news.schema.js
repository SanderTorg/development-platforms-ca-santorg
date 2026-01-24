import { z } from "zod";
import { dateToString } from "../../utils/date-tostring.js";
import { MetaSchema } from "../../schema.js";
export const createArticleSchema = z.object({
    title: z.string().min(1, "Title is required"),
    body: z.string().min(1, "Body is required"),
    category: z.string().min(1, "Category is required"),
});
export const articleSchema = z.object({
    id: z.string(),
    title: z.string().max(200),
    body: z.string().nullish(),
    category: z.string().nullish(),
    submitted_by: z.string(),
    created_at: z.date().transform(dateToString),
});
export const ArticlesWithUserSchema = articleSchema.extend({
    author: z
        .object({
        email: z.string(),
        id: z.string(),
    })
        .optional(),
});
export const paginationSchema = z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
});
export const ArticlesWithUserResponseSchema = z.object({
    ok: z.boolean(),
    message: z.string().optional(),
    data: z.array(ArticlesWithUserSchema),
    meta: MetaSchema,
});
