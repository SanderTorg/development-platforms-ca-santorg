import { describe, it, expect, vi, beforeEach } from "vitest";
import news from "./news.route.js";
import { supabase } from "../../db/supabase.js";
import { sign } from "hono/jwt";
import { JWT_SECRET, JWT_ALG } from "../../utils/jwt.js";
vi.mock("../../db/supabase", () => ({
    supabase: {
        from: vi.fn(),
    },
}));
describe("News Routes", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });
    describe("GET /", () => {
        it("should return a list of articles", async () => {
            const mockData = [
                {
                    id: "1",
                    title: "Test News",
                    body: "Content",
                    author: { email: "author@test.com" },
                },
            ];
            const rangeMock = vi.fn().mockReturnValue({
                data: mockData,
                count: 1,
                error: null,
            });
            const orderMock = vi.fn().mockReturnValue({
                range: rangeMock,
            });
            const selectMock = vi.fn().mockReturnValue({
                order: orderMock,
            });
            supabase.from.mockReturnValue({
                select: selectMock,
            });
            const res = await news.request("/?page=1&limit=10");
            expect(res.status).toBe(200);
            const body = await res.json();
            expect(body.ok).toBe(true);
            expect(body.data).toHaveLength(1);
            expect(body.data[0].title).toBe("Test News");
        });
    });
    describe("POST /", () => {
        it("should create an article when authenticated", async () => {
            const token = await sign({ sub: "user-123", role: "authenticated" }, JWT_SECRET, JWT_ALG);
            const singleMock = vi.fn().mockReturnValue({
                data: { id: "news-1", title: "New Post", category: "Tech" },
                error: null,
            });
            const selectMock = vi.fn().mockReturnValue({
                single: singleMock,
            });
            const insertMock = vi.fn().mockReturnValue({
                select: selectMock,
            });
            supabase.from.mockReturnValue({
                insert: insertMock,
            });
            const formData = new FormData();
            formData.append("title", "New Post");
            formData.append("body", "Some content");
            formData.append("category", "Tech");
            const res = await news.request("/", {
                method: "POST",
                body: formData,
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            expect(res.status).toBe(201);
            const json = await res.json();
            expect(json).toHaveProperty("message", "Article created");
            expect(json.article).toHaveProperty("title", "New Post");
        });
        it("should fail without token", async () => {
            const formData = new FormData();
            formData.append("title", "New Post");
            formData.append("body", "Some content");
            formData.append("category", "Tech");
            const res = await news.request("/", {
                method: "POST",
                body: formData,
            });
            expect(res.status).toBe(401);
        });
    });
});
