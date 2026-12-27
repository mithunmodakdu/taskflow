import {z} from "zod";

export const CreateUserZodSchema = z.object({
  name: z.string().trim().min(1).max(255),
	age: z.int().min(0),
	email: z.email().max(300).toLowerCase()
});