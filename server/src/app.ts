import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import { createPublicRouter } from "./modules/publicRoutes.js";
import { createAdminRouter } from "./modules/adminRoutes.js";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: process.env.CORS_ORIGIN || "http://localhost:5173",
      credentials: true,
    })
  );
  app.use(express.json({ limit: "1mb" }));
  app.use(cookieParser());

  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      service: "td-vithani-corporate-api",
      timestamp: new Date().toISOString(),
    });
  });

  app.use("/api/public", createPublicRouter());
  app.use("/api", createPublicRouter());
  app.use("/api/admin", createAdminRouter());

  return app;
}
