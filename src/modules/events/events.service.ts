import type { EventsRepository, NewEvent } from "./events.repository.js";
export function createEventsService(repository: EventsRepository) {
  return {
    listEvents() {
      return repository.findAll();
    },
    getEvent(id: number) {
      return repository.findById(id);
    },
    createEvent(data: NewEvent) {
      return repository.create(data);
    },
    replaceEvent(id: number, data: NewEvent) {
      return repository.replace(id, data);
    },
    updateEvent(id: number, changes: Partial<NewEvent>) {
      return repository.update(id, changes);
    },
    deleteEvent(id: number) {
      return repository.remove(id);
    },
  };
}

export type EventsService = ReturnType<typeof createEventsService>;
