import express from "express";
import { upload } from "../uploads/memoryUpload.js";
import {
    createPlanet,
    updatePlanet,
    deletePlanet,
    getPlanetById,
    getPlanetImage,
    getAllPlanets
} from "../controllers/planets.controller.js";

const router = express.Router();

router.get("/", getAllPlanets);
router.get("/:id/image", getPlanetImage);
router.get("/:id", getPlanetById);
router.put("/:id", upload.single("image"), updatePlanet);
router.delete("/:id", deletePlanet);
router.post("/", upload.single("image"), createPlanet);

export default router;