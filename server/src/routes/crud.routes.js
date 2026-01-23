import express from "express";
import { upload } from "../uploads/memoryUpload.js";

export function createCrudRoutes(controller) {
  const router = express.Router();

  router.get("/", controller.getAll);
  router.get("/:id", controller.getById);
  router.get("/:id/image", controller.getImage);
  router.post("/", upload.single("image"), controller.create);
  router.put("/:id", upload.single("image"), controller.update);
  router.delete("/:id", controller.delete);

  return router;
}
