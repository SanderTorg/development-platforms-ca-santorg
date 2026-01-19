import { Hono } from "hono";

const news = new Hono();

news.get("/", (c) => {
  return c.json({ message: "News endpoint is working!" });
});

export default news;
