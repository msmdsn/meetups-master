import type { CreateMeetupDto } from "../dto/meetup.js";
import { randomUUIDv7 as uuid } from "node:crypto";

export class Meetup {
    id: string;
    title: string;
    description: string;
    tags: string[];     // could be a different entity
    datetime: string;   // could be a Date object
    location: string;   // just a name, could be a Geo

    constructor({ datetime, description, location, tags, title }: CreateMeetupDto, id?: string) {
        this.id = id ?? uuid();
        this.datetime = datetime;
        this.description = description;
        this.location = location;
        this.tags = tags;
        this.title = title;
    }
}