import { Router } from "express";
import { MeetupsController } from "../controllers/meetups.js";
import { MeetupsRepository } from "../repositories/meetups.js";
import { MeetupsService } from "../services/meetups.js";

import { pool } from "../db-connection.js";
import { withAuth } from "../middleware/auth.js";
import { withWritePermissions } from "../middleware/permissions.js";

const repository = new MeetupsRepository(pool);
const service = new MeetupsService(repository);
const controller = new MeetupsController(service); 

export const meetupsRouter = Router()
    .use(withAuth)
    .get("/", controller.getAll)
    .get("/:id", controller.getById)
    .use(withWritePermissions)
    .post("/", controller.create)
    .put("/:id", controller.update)
    .patch("/:id", controller.update)
    .delete("/:id", controller.delete);