import { z } from "zod";

export const CreateUserZodSchema = z.object({
  name: z
    .string({ error: "Name must be string" })
    .trim()
    .min(1, { error: "Name must be more than 1 character" })
    .max(255, { error: "Name must be less than 255 characters" }),
  age: z.int({error: "Age must be whole number"}).min(0, {error: "Age must be zero or more than zero"}),
  email: z.email({error: "Email is invalid"}).max(300, { error: "Name must be less than 300 characters" } ).toLowerCase(),
});

export type CreateUserInputType = z.infer<typeof CreateUserZodSchema>;
