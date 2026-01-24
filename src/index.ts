import { serve } from "@hono/node-server";
import { app, BASE_URL } from "./app.js";

serve(
  {
    fetch: app.fetch,
    port: 3400,
  },
  (info) => {
    console.log(
      `Server is running on http://localhost:${info.port}/${BASE_URL}`,
    );
  },
);
