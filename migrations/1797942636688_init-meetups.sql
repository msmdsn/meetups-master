-- Up Migration

CREATE TABLE IF NOT EXISTS Meetups (
    id UUID PRIMARY KEY,
    title VARCHAR(50),
    description VARCHAR(200),
    tags TEXT[],
    datetime TIMESTAMP,
    location VARCHAR(50)
);

-- Down Migration

DROP TABLE Meetups;