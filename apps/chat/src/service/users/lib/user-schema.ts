import z from "zod";

const usernameSchema = z
  .string()
  .min(1)
  .max(50)
  .regex(/^[A-Za-z0-9\_\-\.]+$/);

const passwordSchema = z.string().min(12).max(255);

export { usernameSchema, passwordSchema };
