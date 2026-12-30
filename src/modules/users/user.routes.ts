import { Router } from "express"
import { validateRequest } from "@/middlewares/validateRequest"
import * as userController from "@/modules/users/user.controller"
import {
	CreateUserZodSchema,
	UpdateUserZodSchema,
} from "@/modules/users/user.validation"

export const userRoutes = Router()

userRoutes.post(
	"/",
	validateRequest(CreateUserZodSchema),
	userController.createUser,
)
userRoutes.get("/", userController.getAllUsers)
userRoutes.get("/:id", userController.getUserById)
userRoutes.patch(
	"/:id",
	validateRequest(UpdateUserZodSchema),
	userController.updateUser,
)
userRoutes.delete("/:id", userController.deleteUser)
