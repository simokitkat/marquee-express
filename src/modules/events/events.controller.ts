import type { Request, Response } from "express";
import type { EventsService } from "./events.service.js";
import type {
  UpdateEventInput,
  CreateEventInput,
  EventIdParams,
} from "./events.schemas.js";

export function createEventsController(service: EventsService) {
  return {
    async list(req: Request, res: Response) {
      const events = await service.listEvents();
      res.json(events);
    },

    async getById(req: Request, res: Response) {
      const { id }: EventIdParams = res.locals.params;
      const event = await service.getEvent(id);

      if (!event) {
        return res.status(404).json({ error: "Event not found" });
      }

      res.json(event);
    },

    async create(req: Request, res: Response) {
      const data: CreateEventInput = res.locals.body;
      const event = await service.createEvent(data);

      res.status(201).json(event);
    },

    async replace(req: Request, res: Response) {
      const { id }: EventIdParams = res.locals.params;
      const data: CreateEventInput = res.locals.body;
      const event = await service.replaceEvent(id, data);

      if (!event) {
        return res.status(404).json({ error: "Event not found" });
      }

      res.json(event);
    },

    async update(req: Request, res: Response) {
      const { id }: EventIdParams = res.locals.params;
      const data: UpdateEventInput = res.locals.body;
      const event = await service.updateEvent(id, data);

      if (!event) {
        return res.status(404).json({ error: "Event not found" });
      }

      res.json(event);
    },

    async remove(req: Request, res: Response) {
      const { id }: EventIdParams = res.locals.params;
      const removed = await service.deleteEvent(id);

      if (!removed) {
        return res.status(404).json({ error: "Event not found" });
      }

      res.status(204).end();
    },
  };
}

export type EventsController = ReturnType<typeof createEventsController>;
