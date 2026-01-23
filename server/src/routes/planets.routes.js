import { createCrudRoutes } from "./crud.routes.js";
import { createCrudController } from "../controllers/crud.controller.js";
import { PlanetModel } from "../models/planets.model.js";

const planetController = createCrudController(PlanetModel);
const planetRoutes = createCrudRoutes(planetController);

export default planetRoutes;
