import type { CreateMeetupDto } from "../dto/meetup.js";
import { randomUUIDv7 as uuid } from "node:crypto";

export class Meetup {
    id: string;
    title: string;
    description: string;
    datetime: Date;
    location: string;   // just a name, could be a Geo
    tags: string[];     // could be a different entity

    constructor({ datetime, description, location, tags, title }: CreateMeetupDto, id?: string) {
        this.id = id ?? uuid();
        this.datetime = datetime;
        this.description = description;
        this.location = location;
        this.tags = tags;
        this.title = title;
    }
}