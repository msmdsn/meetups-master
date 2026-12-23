-- Up Migration

CREATE TABLE IF NOT EXISTS Users(
    id UUID NOT NULL UNIQUE PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password TEXT NOT NULL,
    "isOrganizer" BOOLEAN
);

-- Down Migration

DROP TABLE Users;