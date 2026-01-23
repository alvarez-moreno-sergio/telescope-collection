export function createCrudController(model) {
  return {
    getAll: (req, res) => {
      try {
        const rows = model.getAll();
        res.json(rows);
      } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to get items" });
      }
    },

    getById: (req, res) => {
      try {
        const row = model.getById(req.params.id);
        if (!row) return res.status(404).json({ error: "Not found" });
        res.json(row);
      } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to get item" });
      }
    },

    getImage: (req, res) => {
      try {
        const row = model.getImage(req.params.id);
        if (!row) return res.status(404).end();

        res.setHeader("Content-Type", row.image_mime);
        res.setHeader("Cache-Control", "public, max-age=31536000");
        res.setHeader("Content-Length", row.image.length);
        res.send(row.image);
      } catch (err) {
        console.error(err);
        res.status(500).end();
      }
    },

    create: (req, res) => {
      try {
        if (!req.file) return res.status(400).json({ error: "Image required" });
        const item = model.create({
          title: req.body.title,
          subtitle: req.body.subtitle,
          imageBuffer: req.file.buffer,
          mime: req.file.mimetype,
        });
        res.status(201).json(item);
      } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to create item" });
      }
    },

    update: (req, res) => {
      try {
        const item = model.update({
          id: req.params.id,
          title: req.body.title,
          subtitle: req.body.subtitle,
          imageBuffer: req.file?.buffer,
          mime: req.file?.mimetype,
        });
        res.json(item);
      } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to update item" });
      }
    },

    delete: (req, res) => {
      try {
        model.delete(req.params.id);
        res.status(204).end();
      } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to delete item" });
      }
    },
  };
}