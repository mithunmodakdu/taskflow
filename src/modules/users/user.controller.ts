import type { Request, Response } from "express"
import * as userService from "@/modules/users/user.service"
import { sendResponse } from "@/utils/sendResponse"

export const createUser = async (req: Request, res: Response) => {
	const result = await userService.createUser(req.body)

	if (!result.ok) {
		sendResponse(res, {
			statusCode: 409,
			success: false,
			message: result.error,
		})

		return
	}

	sendResponse(res, {
		statusCode: 201,
		success: true,
		message: "User created successfully",
		data: result.data,
	})
}

export const getAllUsers = async (_req: Request, res: Response) => {
	const users = await userService.getAllUsers()

	sendResponse(res, {
		statusCode: 200,
		success: true,
		message: "Users retrieved successfully.",
		data: users,
	})
}

export const getUserById = async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const user = await userService.getUserById(id)

	if (!user) {
		sendResponse(res, {
			statusCode: 404,
			success: false,
			message: "User Not Found",
		})
		return
	}

	sendResponse(res, {
		statusCode: 201,
		success: true,
		message: "User retrieved successfully.",
		data: user,
	})
}

export const updateUser = async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const result = await userService.updateUser(id, req.body)

	if (!result.ok) {
		const statusCode = result.reason === "NOT_FOUND" ? 404 : 409
		sendResponse(res, {
			statusCode,
			success: false,
			message: result.error,
		})

		return
	}

	sendResponse(res, {
		statusCode: 200,
		success: true,
		message: "User updated successfully",
		data: result.data,
	})
}

export const deleteUser = async (req: Request, res: Response) => {
	const id = Number(req.params.id)

	const existing = await userService.getUserById(id)

	if (!existing) {
		sendResponse(res, {
			statusCode: 404,
			success: false,
			message: "User not found",
		})
	}

	await userService.deleteUser(id)

	sendResponse(res, {
		statusCode: 200,
		success: true,
		message: "User deleted successfully",
	})
}
