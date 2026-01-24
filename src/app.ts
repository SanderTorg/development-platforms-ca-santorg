import { Hono } from "hono";
import news from "./modules/news/news.route.js";
import auth from "./modules/auth/auth.route.js";
import { BASE_URL } from "./utils/constants.js";

const app = new Hono().basePath(BASE_URL);

app.get("/", (c) => c.json({ message: "Welcome to the API" }));

app.route("/news", news);
app.route("/auth", auth);

export { app };
export type AppType = typeof app;
