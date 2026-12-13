import { Router } from "express";
import type { EventsController } from "./events.controller.js";

export function createEventsRouter(controller: EventsController) {
  const router = Router();

  router.route("/").get(controller.list).post(controller.create);

  router
    .route("/:id")
    .get(controller.getById)
    .put(controller.replace)
    .patch(controller.update)
    .delete(controller.remove);

  return router;
}
