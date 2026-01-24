import { describe, it, expect, vi, beforeEach } from "vitest";
import auth from "./auth.route.js";
import { supabase } from "../../db/supabase.js";
import * as bcrypt from "bcryptjs";
vi.mock("../../db/supabase", () => ({
    supabase: {
        from: vi.fn(() => ({
            select: vi.fn(() => ({
                eq: vi.fn(() => ({
                    single: vi.fn(),
                })),
            })),
            insert: vi.fn(() => ({
                select: vi.fn(() => ({
                    single: vi.fn(),
                })),
            })),
        })),
    },
}));
vi.mock("bcryptjs", () => ({
    hash: vi.fn(() => Promise.resolve("hashed_password")),
    compare: vi.fn(() => Promise.resolve(true)),
}));
describe("Auth Routes", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });
    describe("POST /register", () => {
        it("should register a new user successfully", async () => {
            const selectMock = vi.fn().mockReturnValue({ data: null });
            const insertMock = vi.fn().mockReturnValue({
                data: { id: "user-123", email: "test@example.com" },
                error: null,
            });
            supabase.from.mockReturnValue({
                select: vi.fn().mockReturnValue({
                    eq: vi.fn().mockReturnValue({
                        single: selectMock,
                    }),
                }),
                insert: vi.fn().mockReturnValue({
                    select: vi.fn().mockReturnValue({
                        single: insertMock,
                    }),
                }),
            });
            const formData = new FormData();
            formData.append("email", "test@example.com");
            formData.append("password", "password123");
            const res = await auth.request("/register", {
                method: "POST",
                body: formData,
            });
            expect(res.status).toBe(201);
            const body = await res.json();
            expect(body).toHaveProperty("message", "User registered successfully");
            expect(body.user).toHaveProperty("email", "test@example.com");
        });
        it("should return 409 if user already exists", async () => {
            const selectMock = vi.fn().mockReturnValue({ data: { id: "existing" } });
            supabase.from.mockReturnValue({
                select: vi.fn().mockReturnValue({
                    eq: vi.fn().mockReturnValue({
                        single: selectMock,
                    }),
                }),
            });
            const formData = new FormData();
            formData.append("email", "existing@example.com");
            formData.append("password", "password123");
            const res = await auth.request("/register", {
                method: "POST",
                body: formData,
            });
            expect(res.status).toBe(409);
            expect(await res.json()).toEqual({ error: "User already exists" });
        });
    });
});
