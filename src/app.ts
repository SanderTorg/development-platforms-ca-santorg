import { Hono } from "hono";
import dotenv from "dotenv";
import news from "./modules/news/news.route.js";

dotenv.config();

const BASE_URL = process.env.BASE_URL || "api/v1";

export const app = new Hono().basePath(BASE_URL).route("/products", news);

export type AppType = typeof app;
