import db from "../db/index.js";

export const PlanetModel = {
    create({ title, subtitle, imageBuffer, mime }) {
        const stmt = db.prepare(`
            INSERT INTO planets (title, subtitle, image, image_mime)
            VALUES (?, ?, ?, ?)
        `);

        const result = stmt.run(title, subtitle, imageBuffer, mime);
        return this.getById(result.lastInsertRowid);
    },

    update({ id, title, subtitle, imageBuffer, mime }) {
        if (imageBuffer) {
            db.prepare(`
                UPDATE planets
                SET title = ?, subtitle = ?, image = ?, image_mime = ?
                WHERE id = ?
            `).run(title, subtitle, imageBuffer, mime, id);
        }
        else {
            db.prepare(`
                UPDATE planets
                SET title = ?, subtitle = ?
                WHERE id = ?
            `).run(title, subtitle, id);
        }

        return this.getById(id);
    },

    delete(id) {
        db.prepare(`
            DELETE FROM planets
            WHERE id = ?
        `).run(id);

        return id;
    },

    getById(id) {
        return db.prepare(`
            SELECT id, title, subtitle, created_at
            FROM planets
            WHERE id = ?
        `).get(id);
    },

    getAll() {
        return db.prepare(`
            SELECT id, title, subtitle, created_at
            FROM planets
            ORDER BY id ASC
        `).all();
    },

    getImage(id) {
        return db.prepare(`
            SELECT image, image_mime
            FROM planets
            WHERE id = ?
        `).get(id);
    }
};