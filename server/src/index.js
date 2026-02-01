import os from "os";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import "./db/migrate.js";

import planetRoutes from "./routes/planets.routes.js";
import satelliteRoutes from "./routes/satellites.routes.js";
import messierRoutes from "./routes/messier.routes.js";

function getLocalIPs() {
  const interfaces = os.networkInterfaces();
  const ips = [];

  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === "IPv4" && !iface.internal) {
        ips.push(`${name}: ${iface.address}`);
      }
    }
  }

  return ips;
}

dotenv.config();

const app = express();
app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin) return cb(null, true);

      const hostname = new URL(origin).hostname;

      if (
        hostname === "localhost" ||
        hostname.startsWith("192.168.")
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
  console.log(`Server running on ${getLocalIPs().join("\n")}:${PORT}`);
});
