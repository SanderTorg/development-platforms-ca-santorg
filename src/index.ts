import { serve } from "@hono/node-server";
import { app } from "./app.js";
import { BASE_URL } from "./utils/constants.js";

serve(
  {
    fetch: app.fetch,
    port: 3400,
  },
  (info) => {
    console.log(
      `Server is running on http://localhost:${info.port}${BASE_URL}`,
    );
  },
);
