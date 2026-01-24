import { Hono } from "hono";
import dotenv from "dotenv";
import news from "./modules/news/news.route.js";
import auth from "./modules/auth/auth.route.js";

dotenv.config();

export const BASE_URL = process.env.API_VERSION_URL || "/api/v1";

const app = new Hono().basePath(BASE_URL);

app.get("/", (c) => c.json({ message: "Welcome to the API" }));

app.route("/news", news);
app.route("/auth", auth);

export { app };
export type AppType = typeof app;
