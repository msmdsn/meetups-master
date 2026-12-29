import "./cron-jobs.js";

import express from 'express';
import { meetupsRouter } from './routes/meetups.js';
import { errorHandler } from './middleware/error-handler.js';
import { authRouter } from './routes/auth.js';

import fs from "fs";
import swaggerUi from "swagger-ui-express";
import path from "path";

const app = express();
const port = process.env.PORT;

app.set("query parser", "extended")
app.use(express.json());

try {
    const swaggerDocument = JSON.parse(
        fs.readFileSync(path.resolve(process.cwd(), "swagger-schema.json"), "utf-8")
    );

    app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
} catch (error) {
    console.error("Failed to load docs", error);
}

app.use(authRouter)
app.use("/meetups", meetupsRouter);

app.use(errorHandler)

app.listen(port, () => console.log(`Server listening on port ${port}`));