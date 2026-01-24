import { jwt } from "hono/jwt";
export const JWT_SECRET = process.env.JWT_SECRET || "";
export const JWT_ALG = "HS256";
export const authMiddleware = jwt({
    secret: JWT_SECRET,
    alg: JWT_ALG,
});
