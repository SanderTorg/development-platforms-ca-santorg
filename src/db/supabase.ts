import { createClient } from "@supabase/supabase-js";
import type { Context } from "hono";
import "dotenv/config";

export const createSupabaseClient = (c: Context) => {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error(
      "Missing SUPABASE_URL or SUPABASE_KEY environment variables",
    );
  }

  const supabase = createClient(supabaseUrl, supabaseKey);

  return supabase;
};

export const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_KEY!,
);
