const express = require("express");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3008;

const notifications = [];
const webhookEvents = [];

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
  res.json({ status: "UP", service: "notification-service" });
});

app.get("/notifications", (req, res) => {
  res.json(notifications);
});

app.post("/notifications", (req, res) => {
  const { userId, channel, message } = req.body;
  if (!userId || !message) {
    return res.status(400).json({ error: "userId and message required" });
  }
  const notification = {
    id: notifications.length + 1,
    userId,
    channel: channel || "email",
    message,
    status: "SENT",
    createdAt: new Date().toISOString(),
  };
  notifications.push(notification);
  res.status(201).json(notification);
});

app.post("/webhooks/github", (req, res) => {
  const event = req.headers["x-github-event"] || "unknown";
  webhookEvents.push({
    event,
    receivedAt: new Date().toISOString(),
  });
  console.log(`received GitHub webhook event: ${event}`);
  res.status(202).json({ received: true, event });
});

app.get("/webhooks/events", (req, res) => {
  res.json(webhookEvents);
});

const server = app.listen(PORT, () => {
  console.log(`notification-service listening on port ${PORT}`);
});

process.on("SIGTERM", () => {
  console.log("SIGTERM received, shutting down");
  server.close(() => process.exit(0));
});
