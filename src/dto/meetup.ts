import type { Meetup } from "../models/meetup.js";

export type CreateMeetupDto = Omit<Meetup, "id">;
export type UpdateMeetupDto = Partial<Omit<Meetup, "id">>;