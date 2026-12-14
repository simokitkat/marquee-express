import type { Request, Response } from "express";
import { EventsService } from "./events.service.js";

export function createEventsController(service: EventsService) {
  return {
    async list(req: Request, res: Response) {
      const events = await service.listEvents();
      res.json(events);
    },

    async getById(req: Request, res: Response) {
      const id = Number(req.params.id);
      const event = await service.getEvent(id);

      if (!event) {
        return res.status(404).json({ error: "Event not found" });
      }

      res.json(event);
    },

    async create(req: Request, res: Response) {
      const event = await service.createEvent(req.body);
      res.status(201).json(event);
    },

    async replace(req: Request, res: Response) {
      const id = Number(req.params.id);
      const event = await service.replaceEvent(id, req.body);

      if (!event) {
        return res.status(404).json({ error: "Event not found" });
      }

      res.json(event);
    },

    async update(req: Request, res: Response) {
      const id = Number(req.params.id);
      const event = await service.updateEvent(id, req.body);

      if (!event) {
        return res.status(404).json({ error: "Event not found" });
      }

      res.json(event);
    },

    async remove(req: Request, res: Response) {
      const id = Number(req.params.id);
      const removed = await service.deleteEvent(id);

      if (!removed) {
        return res.status(404).json({ error: "Event not found" });
      }

      res.status(204).end();
    },
  };
}

export type EventsController = ReturnType<typeof createEventsController>;
