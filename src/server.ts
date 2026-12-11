import { createServer } from "node:http";

const PORT = 3000;

const server = createServer((req, res) => {
  console.log(req.method, req.url);

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "Hello from marquee-express!" }));
});

server.listen(PORT, () => {
  console.log(
    `Listening on http://localhost:${PORT} which is the domain name of the IP address of http://127.0.0.1:${PORT}`,
  );
});
