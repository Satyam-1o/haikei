import cors from "cors";
import express from "express";
import { env } from "./config/env.js";
import { errorHandler, notFound } from "./middleware/error.js";
import { wallpapersRouter } from "./routes/wallpapers.js";
import { personalRouter } from "./routes/personal.js";

export function createApp() {
  const app = express();
  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || env.clientOrigins.includes(origin)) return callback(null, true);
        return callback(new Error(`CORS blocked for origin: ${origin}`));
      },
    }),
  );
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, service: "haikei-server" });
  });

  app.use("/api/wallpapers", wallpapersRouter);
  app.use("/api/personal", personalRouter);

  app.use(notFound);
  app.use(errorHandler);
  return app;
}
