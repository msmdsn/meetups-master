import type { CreateMeetupDto, MeetupFilters, UpdateMeetupDto } from "../dto/meetup.js";
import { Meetup } from "../models/meetup.js";
import type { MeetupsRepository } from "../repositories/meetups.js";

export class MeetupsService {
    constructor(private meetupsRepository: MeetupsRepository) {}

    async getMeetup(id: string) {
        const entry = await this.meetupsRepository.findById(id);
        if (!entry) throw new Error("Not Found");

        return entry;
    }

    getAllMeetups(filters?: MeetupFilters) {
        if (filters)
            return this.meetupsRepository.findAll(filters);
        else
            return this.meetupsRepository.getAll();
    }

    createMeetup(dto: CreateMeetupDto, userId: string) {
        const meetup = new Meetup({...dto, organizerId: userId})
        return this.meetupsRepository.insert(meetup);
    }

    async updateMeetup(id: string, dto: CreateMeetupDto, userId: string) {
        const updated = new Meetup({...dto, organizerId: userId}, id);
        const meetup = await this.meetupsRepository.update(updated);
        if (!meetup) throw new Error("Not Found");

        return meetup;
    }

    async editMeetup(id: string, dto: UpdateMeetupDto) {
        const existing = await this.meetupsRepository.findById(id);
        if (!existing) throw new Error("Not found");

        const edited = new Meetup(Object.assign(existing, dto), existing.id);
        const meetup = await this.meetupsRepository.update(edited);
        if (!meetup) throw new Error("Internal");

        return meetup;
    }

    async deleteMeetup(id: string) {
        const status = await this.meetupsRepository.remove(id);
        if (!status) throw new Error("Not Found");
    }

    async checkOwnership({ meetupId, userId } : {userId: string, meetupId: string}) {
        const meetup = await this.meetupsRepository.findById(meetupId);
        if (!meetup) throw new Error("Not Found")

        return meetup?.organizerId === userId
    }
}