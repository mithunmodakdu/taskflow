import { z } from "zod"
import { CreateUserZodSchema } from "./modules/users/user.validation"

const result = CreateUserZodSchema.safeParse({
	name: "       ",
	age: -36,
	email: "MITHUNGMail.com",
	role: "admin",
})

console.log(result)
console.log(result.error?.issues)

if (!result.success) {
	console.log("message:", result.error.issues[0]?.message)
	console.log("error:", z.flattenError(result.error))
}
