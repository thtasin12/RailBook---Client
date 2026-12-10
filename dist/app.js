import express from "express";
import cors from "cors";
import helmet from "helmet";
import { env } from "./config/env.js";
// Create Express application.
const app = express();
// Hide Express technology information.
app.disable("x-powered-by");
// Security headers.
app.use(helmet());
// Allow frontend communication.
app.use(cors({
    origin: env.WEB_ORIGIN,
    credentials: true,
}));
// Parse incoming JSON requests.
app.use(express.json({ limit: "1mb" }));
// Parse URL-encoded form requests.
app.use(express.urlencoded({ extended: false, limit: "1mb" }));
// Health check.
app.get("/health/live", (_req, res) => {
    res.status(200).json({
        success: true,
        data: {
            status: "alive",
            application: "RailBook API",
        },
    });
});
// API version information.
app.get("/api/v1", (_req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to RailBook API",
        version: "v1",
    });
});
// Handle unknown routes.
app.use((_req, res) => {
    res.status(404).json({
        success: false,
        error: {
            code: "ROUTE_NOT_FOUND",
            message: "The requested endpoint does not exist.",
        },
    });
});
// Central error handler.
const errorHandler = (error, _req, res, next) => {
    if (res.headersSent) {
        next(error);
        return;
    }
    // Handle invalid JSON.
    if (typeof error === "object" &&
        error !== null &&
        "type" in error &&
        error.type === "entity.parse.failed") {
        res.status(400).json({
            success: false,
            error: {
                code: "INVALID_JSON",
                message: "The request body contains invalid JSON.",
            },
        });
        return;
    }
    console.error("Application error:", error);
    res.status(500).json({
        success: false,
        error: {
            code: "INTERNAL_SERVER_ERROR",
            message: "Something went wrong.",
        },
    });
};
app.use(errorHandler);
export { app };
//# sourceMappingURL=app.js.map