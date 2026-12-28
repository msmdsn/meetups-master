import type { CreateMeetupDto } from "../dto/meetup.js";
import { randomUUIDv7 as uuid } from "node:crypto";

export class Meetup {
    id: string;
    title: string;
    description: string | null;
    datetime: Date;
    location: string;   // just a name, could be a Geo type
    tags: string[];     // could be a different entity
    organizerId: string;

    constructor(data: CreateMeetupDto & { organizerId: string }, id?: string) {
        const { datetime, description, location, tags, title, organizerId } = data

        this.id = id ?? uuid();
        this.datetime = new Date(datetime);
        this.description = description;
        this.location = location;
        this.tags = tags ?? [];
        this.title = title;
        this.organizerId = organizerId;
    }
}