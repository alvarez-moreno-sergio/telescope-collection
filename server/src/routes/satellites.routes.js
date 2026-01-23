import { createCrudRoutes } from "./crud.routes.js";
import { createCrudController } from "../controllers/crud.controller.js";
import { SatelliteModel } from "../models/satellites.model.js";

const satelliteController = createCrudController(SatelliteModel);
const satelliteRoutes = createCrudRoutes(satelliteController);

export default satelliteRoutes;
