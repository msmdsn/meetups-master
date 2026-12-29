import type { Request, Response } from "express";
import type { MeetupsService } from "../services/meetups.js";
import type { CreateMeetupDto } from "../dto/meetup.js";

class MeetupsController {
    private meetupsService: MeetupsService

    constructor(service: MeetupsService) {
        this.meetupsService = service
    }

    getById = async (req: Request, res: Response) => {
        const id = req.params.id as string;
        const data = await this.meetupsService.getMeetup(id);
        res.status(200).json(data);
    }

    getAll = async (req: Request, res: Response) => {
        const data = await this.meetupsService.searchMeetups(req.validatedQuery);
        res.status(200).json(data);
    }

    create = async (req: Request, res: Response) => {
        const dto = req.body as CreateMeetupDto;
        const ownerId = req?.user?.id;
        if (!ownerId) {
            throw new Error("Internal")
        }

        const result = await this.meetupsService.createMeetup(dto, ownerId);
        res.status(201).json(result);
    }

    update = async (req: Request<{ id: string }>, res: Response) => {
        const {method, body: dto, params: { id }, user} = req;

        if (!user) throw new Error("Internal")

        if (method === "PUT")
            await this.meetupsService.updateMeetup(id, dto, user?.id)
        if (method === "PATCH") 
            await this.meetupsService.editMeetup(id, dto)

        res.status(204).send();
    }

    delete = async (req: Request<{ id: string }>, res: Response) => {
        await this.meetupsService.deleteMeetup(req.params.id)
        res.status(204).send();
    }
}

export { MeetupsController };