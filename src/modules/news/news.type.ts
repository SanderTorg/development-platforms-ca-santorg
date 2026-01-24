import { z } from "zod";
import { ArticlesWithUserResponseSchema } from "./news.schema.js";

export type ArticlesWithUserResponse = z.infer<
  typeof ArticlesWithUserResponseSchema
>;
