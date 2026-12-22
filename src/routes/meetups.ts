import { Router } from "express";
import { MeetupsController } from "../controllers/meetups.js";
import { MeetupsRepository } from "../repositories/meetups.js";
import { MeetupsService } from "../services/meetups.js";

import { pool } from "../db-connection.js";

const repository = new MeetupsRepository(pool);
const service = new MeetupsService(repository);
const controller = new MeetupsController(service); 

export const meetupsRouter = Router()
    .get("/", controller.getAll)
    .get("/:id", controller.getById)
    .post("/", controller.create)
    .put("/:id", controller.update)
    .patch("/:id", controller.update)
    .delete("/:id", controller.delete);