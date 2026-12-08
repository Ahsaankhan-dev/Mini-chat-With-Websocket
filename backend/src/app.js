import express from "express";
import cors from "cors";
import { FRONTEND_URL } from "./config/env.js";
import healthRoutes from "./routes/health.routes.js";
import { handleNotFound, handleError } from "./middlewares/error.middleware.js";

const app = express();

app.use(cors({ origin: FRONTEND_URL }));
app.use(express.json({ limit: "16kb" }));
app.use(healthRoutes);
app.use(handleNotFound);
app.use(handleError);

export default app;
