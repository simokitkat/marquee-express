import { createServer, type ServerResponse } from "node:http";

type MarqueeEvent = {
  id: number;
  title: string;
  startsAt: string; // a date as text, like "2027-03-14T19:00:00Z"
  capacity: number; // how many seats
};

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

const PORT = 3000;

function sendJson(res: ServerResponse, status: number, body: unknown) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
}

const server = createServer((req, res) => {
  if (req.method === "GET" && req.url === "/health") {
    return sendJson(res, 200, { status: "ok" });
  }

  if (req.method === "GET" && req.url === "/events") {
    return sendJson(res, 200, events);
  }

  if (req.method === "GET" && req.url?.startsWith("/events/")) {
    const id = Number(req.url.slice("/events/".length));
    const event = events.find((e) => e.id === id);

    if (!event) {
      return sendJson(res, 404, { error: "Event not found" });
    }

    return sendJson(res, 200, event);
  }

  return sendJson(res, 404, { error: "Not found" });
});

server.listen(PORT, () => {
  console.log(
    `Listening on http://localhost:${PORT} which is the hostname of the IP address of http://127.0.0.1:${PORT}`,
  );
});
