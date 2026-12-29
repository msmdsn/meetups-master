import "./cron-jobs.js";

import express from 'express';
import { meetupsRouter } from './routes/meetups.js';
import { errorHandler } from './middleware/error-handler.js';
import { authRouter } from './routes/auth.js';

const app = express();
const port = process.env.PORT;

app.set("query parser", "extended")
app.use(express.json());

app.use(authRouter)
app.use("/meetups", meetupsRouter);

app.use(errorHandler)

app.listen(port, () => console.log(`Server listening on port ${port}`));