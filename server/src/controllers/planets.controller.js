import { PlanetModel } from "../models/planets.model.js";

export const createPlanet = (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: "Image is required" });
    }

    const planet = PlanetModel.create({
        title: req.body.title,
        subtitle: req.body.subtitle,
        imageBuffer: req.file.buffer,
        mime: req.file.mimetype
    });

    res.status(201).json(planet);
};

export const updatePlanet = (req, res) => {
    const planet = PlanetModel.update({
        id: req.params.id,
        title: req.body.title,
        subtitle: req.body.subtitle,
        imageBuffer: req.file?.buffer ?? null,
        mime: req.file?.mimetype ?? null
    });

    if (!planet) {
        return res.status(404).json({ error: "Planet not found." });
    }

    res.json(planet);
};

export const deletePlanet = (req, res) => {
    const deletedPlanetId = PlanetModel.delete(req.params.id);

    if (!deletedPlanetId) {
        return res.status(404).json({ error: "Planet not found." });
    }

    res.json(deletedPlanetId);
};

export const getPlanetImage = (req, res) => {
    const row = PlanetModel.getImage(req.params.id);

    if (!row) {
        return res.status(404).end();
    }

    res.setHeader("Content-Type", row.image_mime);
    res.setHeader("Cache-Control", "public, max-age=31536000");
    res.setHeader("Content-Length", row.image.length);
    res.send(row.image);
};

export const getPlanetById = (req, res) => {
    const row = PlanetModel.getById(req.params.id);

    if (!row) {
        return res.status(404).end();
    }

    res.json(row);
};

export const getAllPlanets = (_req, res) => {
    const rows = PlanetModel.getAll();
    res.json(rows);
};