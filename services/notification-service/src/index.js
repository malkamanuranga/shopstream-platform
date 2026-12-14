const express = require("express");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3008;

const notifications = [];
const webhookEvents = [];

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

app.listen(PORT, () => {
  console.log(`notification-service listening on port ${PORT}`);
});
