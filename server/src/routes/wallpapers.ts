import { Router } from "express";
import { getWallpaper, searchWallpapers } from "../services/wallhaven.js";
import { HttpError } from "../middleware/error.js";

export const wallpapersRouter = Router();

wallpapersRouter.get("/search", async (req, res, next) => {
  try {
    const result = await searchWallpapers(req.query as Record<string, unknown>);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

wallpapersRouter.get("/:id", async (req, res, next) => {
  try {
    const result = await getWallpaper(req.params.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

wallpapersRouter.get("/:id/download", async (req, res, next) => {
  try {
    const wallpaper = await getWallpaper(req.params.id);
    const imageRes = await fetch(wallpaper.fullImage, { signal: AbortSignal.timeout(20000) });
    if (!imageRes.ok || !imageRes.body) {
      throw new HttpError(502, "Failed to fetch image from Wallhaven");
    }

    const ext = wallpaper.fileType.split("/")[1] || "jpg";
    const filename = `haikei-${wallpaper.id}.${ext}`;
    res.setHeader("Content-Type", wallpaper.fileType || "application/octet-stream");
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
    if (wallpaper.fileSize) res.setHeader("Content-Length", String(wallpaper.fileSize));

    const reader = imageRes.body.getReader();
    const pump = async (): Promise<void> => {
      const { done, value } = await reader.read();
      if (done) {
        res.end();
        return;
      }
      res.write(Buffer.from(value));
      await pump();
    };
    await pump();
  } catch (err) {
    next(err);
  }
});
