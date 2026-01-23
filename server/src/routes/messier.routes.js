import { createCrudRoutes } from "./crud.routes.js";
import { createCrudController } from "../controllers/crud.controller.js";
import { MessierModel } from "../models/messier.model.js";

const messierController = createCrudController(MessierModel);
const messierRoutes = createCrudRoutes(messierController);

export default messierRoutes;
