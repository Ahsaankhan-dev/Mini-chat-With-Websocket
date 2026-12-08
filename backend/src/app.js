const express = require("express");
const cors = require("cors");
const { FRONTEND_URL } = require("./config/env");
const healthRoutes = require("./routes/health.routes");
const { handleNotFound, handleError } = require("./middlewares/error.middleware");

const app = express();

app.use(cors({ origin: FRONTEND_URL }));
app.use(express.json({ limit: "16kb" }));
app.use(healthRoutes);
app.use(handleNotFound);
app.use(handleError);

module.exports = app;
