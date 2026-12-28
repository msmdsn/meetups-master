-- Up Migration

ALTER TABLE Meetups
    ADD COLUMN "organizerId" UUID,
    ADD CONSTRAINT fk_organizer FOREIGN KEY("organizerId") 
    REFERENCES Users(id) ON DELETE CASCADE;

-- Down Migration

ALTER TABLE Meetups
    DROP COLUMN "organizerId";