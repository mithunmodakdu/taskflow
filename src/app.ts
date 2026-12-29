import cookieParser from "cookie-parser"
import cors from "cors"
import express, { type Request, type Response } from "express"
import { userRoutes } from "./modules/users/user.routes"
import { globalErrorHandler } from "./errors/globalErrorHandler";

export const app = express()

const corsOptions = {
	origin: ["http://localhost:3000"],
	optionsSuccessStatus: 200,
}

app.use(cors(corsOptions))
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use("/api/users", userRoutes)

app.get("/", (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: "This is root route",
		author: "Mithun Modak",
	})
})


// Not Found middleware
app.use((_req: Request, res: Response) => {
	res.status(404).json({message: "Route Not Found"})
});

// Global Error handler middleware
app.use(globalErrorHandler);

