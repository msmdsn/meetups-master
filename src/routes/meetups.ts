import { Router } from "express";
import { MeetupsController } from "../controllers/meetups.js";
import { MeetupsRepository } from "../repositories/meetups.js";
import { MeetupsService } from "../services/meetups.js";

import { pool } from "../db-connection.js";
import { withAuth } from "../middleware/auth.js";
import { withOwnership, withWritePermissions } from "../middleware/permissions.js";
import { withValidation } from "../middleware/validation.js";
import { createMeetupDtoSchema, meetupFilterSchema, updateMeetupDtoSchema } from "../dto/meetup.js";

const repository = new MeetupsRepository(pool);
const service = new MeetupsService(repository);
const controller = new MeetupsController(service); 

export const meetupsRouter = Router();

meetupsRouter.use(withAuth);
meetupsRouter.get("/", withValidation(meetupFilterSchema, "query"), controller.getAll);
meetupsRouter.get("/:id", controller.getById);

meetupsRouter.use(withWritePermissions);
meetupsRouter.post("/", withValidation(createMeetupDtoSchema), controller.create);
meetupsRouter.put("/:id", withOwnership(service), withValidation(createMeetupDtoSchema), controller.update);
meetupsRouter.patch("/:id", withOwnership(service), withValidation(updateMeetupDtoSchema), controller.update);
meetupsRouter.delete("/:id", withOwnership(service), controller.delete);