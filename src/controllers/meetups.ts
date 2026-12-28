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
        const data = await this.meetupsService.getAllMeetups(req.validatedQuery);
        res.status(200).json(data);
    }

    create = async (req: Request, res: Response) => {
        const dto = req.body as CreateMeetupDto;
        const result = await this.meetupsService.createMeetup(dto);
        res.status(201).json(result);
    }

    update = async (req: Request, res: Response) => {
        const {method, body: dto, params: { id }} = req;

        if (method === "PUT")
            await this.meetupsService.updateMeetup(id as string, dto)
        if (method === "PATCH") 
            await this.meetupsService.editMeetup(id as string, dto)

        res.status(204).send();
    }

    delete = async (req: Request, res: Response) => {
        await this.meetupsService.deleteMeetup(req.params.id as string)
        res.status(204).send();
    }
}

export { MeetupsController };