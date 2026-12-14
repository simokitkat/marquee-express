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
cp .env.example .env
npm run dev
```

The server listens on http://localhost:3000.

## Endpoints

| Method | Path              | Body                            | Returns                    |
| ------ | ----------------- | ------------------------------- | -------------------------- |
| GET    | `/health`         |                                 | `{ "status": "ok" }`       |
| GET    | `/api/events`     |                                 | all events                 |
| GET    | `/api/events/:id` |                                 | one event, or 404          |
| POST   | `/api/events`     | `title`, `startsAt`, `capacity` | 201 and the created event  |
| PUT    | `/api/events/:id` | `title`, `startsAt`, `capacity` | the replaced event, or 404 |
| PATCH  | `/api/events/:id` | any of those fields             | the updated event, or 404  |
| DELETE | `/api/events/:id` |                                 | 204 with no body, or 404   |

Invalid input gets 400 with a list of problems, and a POST, PUT or PATCH whose body isn't JSON gets 415.
