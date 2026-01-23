import fs from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import db from "./migrate.js";

// placeholder image
const __dirname = dirname(fileURLToPath(import.meta.url));
const placeholderImagePath = join(__dirname, "../../data/placeholder_image.blob");

// read as text
let hex = fs.readFileSync(placeholderImagePath, "utf-8").trim();

// remove the X'' wrapper
if (hex.startsWith("X'") && hex.endsWith("'")) {
  hex = hex.slice(2, -1);
}

// convert hex to actual bytes
const placeholderImage = Buffer.from(hex, "hex");


// ---------------------------
// PLANETS TABLE
// ---------------------------
const planetCount = db.prepare("SELECT COUNT(*) AS count FROM planets").get().count;
if (planetCount === 0) {
  const insertPlanet = db.prepare(`
    INSERT INTO planets (title, subtitle, image, image_mime)
    VALUES (@title, @subtitle, @image, @image_mime)
  `);

  const planets = [
    {
      title: "Mercury",
      subtitle: "The Swift Planet",
      image: placeholderImage,
      image_mime: "image/png",
    },
    {
      title: "Venus",
      subtitle: "Cloudy & Hot",
      image: placeholderImage,
      image_mime: "image/png",
    },
  ];

  const insertMany = db.transaction((items) => {
    for (const item of items) insertPlanet.run(item);
  });
  insertMany(planets);
}

// ---------------------------
// SATELLITES TABLE
// ---------------------------
const satelliteCount = db.prepare("SELECT COUNT(*) AS count FROM satellites").get().count;
if (satelliteCount === 0) {
  const insertSatellite = db.prepare(`
    INSERT INTO satellites (title, subtitle, image, image_mime)
    VALUES (@title, @subtitle, @image, @image_mime)
  `);

  const satellites = [
    {
      title: "Moon",
      subtitle: "Earth's Satellite",
      image: placeholderImage,
      image_mime: "image/png",
    },
    {
      title: "Phobos",
      subtitle: "Mars Inner Moon",
      image: placeholderImage,
      image_mime: "image/png",
    },
  ];

  const insertMany = db.transaction((items) => {
    for (const item of items) insertSatellite.run(item);
  });
  insertMany(satellites);
}

// ---------------------------
// MESSIER CATALOG TABLE
// ---------------------------
const messierCount = db.prepare("SELECT COUNT(*) AS count FROM messier").get().count;
if (messierCount === 0) {
  const insertMessier = db.prepare(`
    INSERT INTO messier (title, subtitle, image, image_mime)
    VALUES (@title, @subtitle, @image, @image_mime)
  `);

  const messiers = [
    {
      title: "M1",
      subtitle: "Crab Nebula",
      image: placeholderImage,
      image_mime: "image/png",
    },
    {
      title: "M31",
      subtitle: "Andromeda Galaxy",
      image: placeholderImage,
      image_mime: "image/png",
    },
  ];

  const insertMany = db.transaction((items) => {
    for (const item of items) insertMessier.run(item);
  });
  insertMany(messiers);
}

console.log("Database seed complete.");
