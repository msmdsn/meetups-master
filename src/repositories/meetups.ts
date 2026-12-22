import type { Meetup } from "../models/meetup.js";

export class MeetupsRepository {
    private data: Meetup[] = [];

    findAll() {
        return [...this.data];
    }

    findById(id: string) {
        return this.data.find(meetup => meetup.id === id);
    }

    insert(meetup: Meetup) {
        this.data.push(meetup);
        return meetup;
    }

    update(meetup: Meetup) {
        const index = this.data.findIndex(current => current.id === meetup.id);
        if (typeof index !== 'number') return false; 

        this.data[index] = meetup;
        return true;
    }

    remove(id: string) {
        const index = this.data.findIndex(meetup => meetup.id === id);
        if (typeof index !== 'number') return false; 

        this.data.splice(index, 1);
        return true;
    }
}