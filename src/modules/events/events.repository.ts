export interface MarqueeEvent {
  id: number;
  title: string;
  startsAt: string; // a date as text, like "2027-03-14T19:00:00Z"
  capacity: number; // how many seats
}

export type NewEvent = Omit<MarqueeEvent, "id">;

export function createInMemoryEventsRepository() {
  const events: MarqueeEvent[] = [
    {
      id: 1,
      title: "Jazz Night",
      startsAt: "2027-03-14T19:00:00Z",
      capacity: 120,
    },
    {
      id: 2,
      title: "Tech Meetup",
      startsAt: "2027-04-02T17:30:00Z",
      capacity: 60,
    },
  ];

  let nextId = events.length + 1;

  return {
    async findAll() {
      return events;
    },

    async findById(id: number) {
      return events.find((e) => e.id === id);
    },

    async create(data: NewEvent) {
      const event: MarqueeEvent = { id: nextId, ...data };

      nextId += 1;

      events.push(event);

      return event;
    },

    async replace(id: number, data: NewEvent) {
      const index = events.findIndex((e) => e.id === id);

      if (index === -1) {
        return undefined;
      }

      const newEvent: MarqueeEvent = { id, ...data };

      events[index] = newEvent;

      return newEvent;
    },

    async update(id: number, changes: Partial<NewEvent>) {
      const index = events.findIndex((e) => e.id === id);

      if (index === -1) {
        return undefined;
      }

      const event: MarqueeEvent = { ...events[index], ...changes };
      events[index] = event;
      return event;
    },

    async remove(id: number) {
      const index = events.findIndex((e) => e.id === id);

      if (index === -1) {
        return false;
      }

      events.splice(index, 1);
      return true;
    },
  };
}

export type EventsRepository = ReturnType<
  typeof createInMemoryEventsRepository
>;
