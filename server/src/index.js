import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import "./db/migrate.js";

import planetRoutes from "./routes/planets.routes.js";
import satelliteRoutes from "./routes/satellites.routes.js";
import messierRoutes from "./routes/messier.routes.js";

dotenv.config();
const app = express();

app.use((req, res, next) => {
  console.log("Serving URL:", req.url);
  next();
});

app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin) return cb(null, true);

      const hostname = new URL(origin).hostname;

      if (
        hostname === "localhost" ||
        hostname.startsWith("192.168.") ||
        hostname === "client" ||
        hostname === "telescope-collection.alvarezmorenosergio.com"
      ) {
        return cb(null, true);
      }

      cb(new Error("CORS blocked"));
    },
  })
);

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/planets", planetRoutes);
app.use("/api/satellites", satelliteRoutes);
app.use("/api/messier", messierRoutes);

const PORT = process.env.PORT || 5050;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on PORT ${PORT}`);
});
