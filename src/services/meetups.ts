import type { CreateMeetupDto, UpdateMeetupDto } from "../dto/meetup.js";
import { Meetup } from "../models/meetup.js";
import type { MeetupsRepository } from "../repositories/meetups.js";

export class MeetupsService {
    private meetupsRepository: MeetupsRepository;

    constructor(repository: MeetupsRepository) {
        this.meetupsRepository = repository;
    }

    getMeetup(id: string) {
        const entry = this.meetupsRepository.findById(id);
        if (!entry) throw new Error("Not found");

        return entry;
    }

    getAllMeetups(): Meetup[] {
        return this.meetupsRepository.findAll();
    }

    createMeetup(dto: CreateMeetupDto): Meetup {
        const meetup = new Meetup(dto)
        return this.meetupsRepository.insert(meetup);
    }

    updateMeetup(id: string, dto: CreateMeetupDto): void {
        const existing = this.meetupsRepository.findById(id);
        if (!existing) throw new Error("Not found");

        const updated = new Meetup(dto, existing.id);
        const status = this.meetupsRepository.update(updated);

        if (!status) throw new Error("Internal");
    }

    editMeetup(id: string, dto: UpdateMeetupDto) {
        const existing = this.meetupsRepository.findById(id);
        if (!existing) throw new Error("Not found");

        const edited = new Meetup({ ...existing, ...dto }, existing.id);
        const status = this.meetupsRepository.update(edited);

        if (!status) throw new Error("Internal");
    }

    deleteMeetup(id: string): void {
        const existing = this.meetupsRepository.findById(id);
        if (!existing) throw new Error("Not found");

        this.meetupsRepository.remove(id);
    }
}