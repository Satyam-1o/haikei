import { Router } from "express";
import { getPersonal, listPersonal } from "../services/personal.js";
import { HttpError } from "../middleware/error.js";

export const personalRouter = Router();

personalRouter.get("/", (req, res) => {
  const typeParam = typeof req.query.type === "string" ? req.query.type : "all";
  const type = typeParam === "desktop" || typeParam === "mobile" ? typeParam : "all";
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(60, Math.max(1, Number(req.query.limit) || 24));
  res.json(listPersonal({ type, page, limit }));
});

personalRouter.get("/:id", (req, res, next) => {
  const item = getPersonal(req.params.id);
  if (!item) return next(new HttpError(404, "Personal wallpaper not found"));
  res.json(item);
});
