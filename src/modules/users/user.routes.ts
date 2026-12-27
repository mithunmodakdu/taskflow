import { Router } from "express";
import * as userController from "./user.controller";
import { validateRequest } from "../../middlewares/validateRequest";
import { CreateUserZodSchema, UpdateUserZodSchema } from "./user.validation";

export const userRoutes = Router();

userRoutes.post(
  "/",
  validateRequest(CreateUserZodSchema),
  userController.createUser,
);
userRoutes.get("/", userController.getAllUsers);
userRoutes.get("/:id", userController.getUserById);
userRoutes.patch(
  "/:id",
  validateRequest(UpdateUserZodSchema),
  userController.updateUser,
);
userRoutes.delete("/:id", userController.deleteUser);
