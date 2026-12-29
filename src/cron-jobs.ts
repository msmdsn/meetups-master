import cron from "node-cron";

import { invalidateSessions } from "./jobs/invalidate-sessions.js";

cron.schedule("0 0 * * *", invalidateSessions)