import express from "express";
import { createInMemoryEventsRepository } from "./modules/events/events.repository.js";
import { createEventsService } from "./modules/events/events.service.js";
import { createEventsController } from "./modules/events/events.controller.js";
import { createEventsRouter } from "./modules/events/events.routes.js";
import { requestTiming } from "./middleware/request-timing.js";
import { notFound } from "./middleware/not-found.js";

const PORT = 3000;

const app = express();

const repository = createInMemoryEventsRepository();
const service = createEventsService(repository);
const controller = createEventsController(service);

app.use(requestTiming);
app.use(express.json({ limit: "100kb" }));

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/events", createEventsRouter(controller));

app.use(notFound);

app.listen(PORT, () => {
  console.log(`Listening on http://localhost:${PORT}`);
});
