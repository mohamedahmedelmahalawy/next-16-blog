import { z } from "zod";

export const signupSchema = z.object({
  name: z.string().min(3, { error: "Name must be at least 3 characters" }),
  email: z.email({ error: "Invalid email address" }),
  password: z
    .string()
    .min(8, { error: "Password must be at least 8 characters" }),
});
