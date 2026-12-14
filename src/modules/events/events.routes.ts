import { Router } from "express";
import type { EventsController } from "./events.controller.js";
import { validate } from "../../middleware/validate.js";
import {
  createEventSchema,
  eventIdSchema,
  updateEventSchema,
} from "./events.schemas.js";

export function createEventsRouter(controller: EventsController) {
  const router = Router();

  router
    .route("/")
    .get(controller.list)
    .post(validate({ body: createEventSchema }), controller.create);

  router
    .route("/:id")
    .get(validate({ params: eventIdSchema }), controller.getById)
    .put(
      validate({ params: eventIdSchema, body: createEventSchema }),
      controller.replace,
    )
    .patch(
      validate({ params: eventIdSchema, body: updateEventSchema }),
      controller.update,
    )
    .delete(validate({ params: eventIdSchema }), controller.remove);

  return router;
}
