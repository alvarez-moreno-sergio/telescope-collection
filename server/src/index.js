import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import "./db/migrate.js";

import planetRoutes from "./routes/planets.routes.js";
// import satelliteRoutes from "./routes/satellites.routes.js";
// import messierRoutes from "./routes/messier.routes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/planets", planetRoutes);
// app.use("/api/satellites", satelliteRoutes);
// app.use("/api/messier", messierRoutes);

const PORT = process.env.PORT || 5050;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
