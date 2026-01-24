import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { sign } from "hono/jwt";
import * as bcrypt from "bcryptjs";
import { supabase } from "../../db/supabase.js";
import { loginSchema, registerSchema } from "./auth.schema.js";
import { JWT_ALG, JWT_SECRET } from "../../utils/jwt.js";
const auth = new Hono();
auth
    .post("/register", zValidator("form", registerSchema), async (c) => {
    const { email, password } = c.req.valid("form");
    const { data: existingUser } = await supabase
        .from("users")
        .select("id")
        .eq("email", email)
        .single();
    if (existingUser) {
        return c.json({ error: "User already exists" }, 409);
    }
    const password_hash = await bcrypt.hash(password, 10);
    const { data: newUser, error } = await supabase
        .from("users")
        .insert([{ email, password_hash }])
        .select()
        .single();
    if (error) {
        return c.json({ error: error.message }, 500);
    }
    return c.json({
        message: "User registered successfully",
        user: { id: newUser.id, email: newUser.email },
    }, 201);
})
    .post("/login", zValidator("form", loginSchema), async (c) => {
    const { email, password } = c.req.valid("form");
    const { data: user, error } = await supabase
        .from("users")
        .select("*")
        .eq("email", email)
        .single();
    if (error || !user) {
        return c.json({ error: "Invalid credentials" }, 401);
    }
    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
        return c.json({ error: "Invalid credentials" }, 401);
    }
    const payload = {
        sub: user.id,
        email: user.email,
        exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24, // 24 hours
    };
    const token = await sign(payload, JWT_SECRET, JWT_ALG);
    return c.json({ token, message: "Login successful" });
});
export default auth;
