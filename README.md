# marquee-express

Marquee is an event-ticketing API.

## Who uses it and what they can do

- **Attendee:** browse events, view one event, book seats
- **Organizer:** create an event, edit their own events
- **Admin:** manage users
- **Payment provider** (an outside company, not a person): charges the attendee's card when they book

## Run it

```bash
npm install
npm run dev
```

The server listens on http://localhost:3000.

## Endpoints

| Method | Path          | Returns                       |
| ------ | ------------- | ----------------------------- |
| GET    | `/health`     | `{ "status": "ok" }`          |
| GET    | `/events`     | all events                    |
| GET    | `/events/:id` | one event, or 404 if no match |
