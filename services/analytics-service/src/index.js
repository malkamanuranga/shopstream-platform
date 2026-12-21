const express = require("express");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3009;

const events = [];

const client = require("prom-client");
client.collectDefaultMetrics();
const httpRequests = new client.Counter({
  name: "http_requests_total",
  help: "Total HTTP requests",
  labelNames: ["method", "status"],
});
app.use((req, res, next) => {
  res.on("finish", () => {
    httpRequests.inc({ method: req.method, status: res.statusCode });
  });
  next();
});
app.get("/metrics", async (req, res) => {
  res.set("Content-Type", client.register.contentType);
  res.end(await client.register.metrics());
});
app.get("/health", (req, res) => {
  res.json({ status: "UP", service: "analytics-service" });
});

app.post("/events", (req, res) => {
  const { type, userId } = req.body;
  if (!type) {
    return res.status(400).json({ error: "type required" });
  }
  const event = {
    id: events.length + 1,
    type,
    userId: userId || null,
    createdAt: new Date().toISOString(),
  };
  events.push(event);
  res.status(201).json(event);
});

app.get("/events", (req, res) => {
  res.json(events);
});

app.get("/stats", (req, res) => {
  const byType = {};
  events.forEach((e) => {
    byType[e.type] = (byType[e.type] || 0) + 1;
  });
  res.json({ totalEvents: events.length, byType });
});

const server = app.listen(PORT, () => {
  console.log(`analytics-service listening on port ${PORT}`);
});

process.on("SIGTERM", () => {
  console.log("SIGTERM received, shutting down");
  server.close(() => process.exit(0));
});
