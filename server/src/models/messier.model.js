import db from "../db/index.js";

export const MessierModel = {
    create({ title, subtitle, imageBuffer, mime }) {
        const stmt = db.prepare(`
            INSERT INTO messier (title, subtitle, image, image_mime)
            VALUES (?, ?, ?, ?)
        `);

        const result = stmt.run(title, subtitle, imageBuffer, mime);
        return this.getById(result.lastInsertRowid);
    },

    update({ id, title, subtitle, imageBuffer, mime }) {
        if (imageBuffer) {
            db.prepare(`
                UPDATE messier
                SET title = ?, subtitle = ?, image = ?, image_mime = ?
                WHERE id = ?
            `).run(title, subtitle, imageBuffer, mime, id);
        }
        else {
            db.prepare(`
                UPDATE messier
                SET title = ?, subtitle = ?
                WHERE id = ?
            `).run(title, subtitle, id);
        }

        return this.getById(id);
    },

    delete(id) {
        db.prepare(`
            DELETE FROM messier
            WHERE id = ?
        `).run(id);

        return id;
    },

    getById(id) {
        return db.prepare(`
            SELECT id, title, subtitle, created_at
            FROM messier
            WHERE id = ?
        `).get(id);
    },

    getAll() {
        return db.prepare(`
            SELECT id, title, subtitle, created_at
            FROM messier
            ORDER BY id ASC
        `).all();
    },

    getImage(id) {
        return db.prepare(`
            SELECT image, image_mime
            FROM messier
            WHERE id = ?
        `).get(id);
    }
};