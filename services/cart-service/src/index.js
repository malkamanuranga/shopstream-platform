const express = require("express");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3004;

const carts = {};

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
  res.json({ status: "UP", service: "cart-service" });
});

app.get("/carts/:userId", (req, res) => {
  const cart = carts[req.params.userId] || [];
  res.json({ userId: req.params.userId, items: cart });
});

app.post("/carts/:userId/items", (req, res) => {
  const { productId, quantity } = req.body;
  if (!productId || !quantity) {
    return res.status(400).json({ error: "productId and quantity required" });
  }
  if (!carts[req.params.userId]) {
    carts[req.params.userId] = [];
  }
  carts[req.params.userId].push({ productId, quantity });
  res.status(201).json({ userId: req.params.userId, items: carts[req.params.userId] });
});

app.delete("/carts/:userId", (req, res) => {
  delete carts[req.params.userId];
  res.json({ message: "cart cleared" });
});

const server = app.listen(PORT, () => {
  console.log(`cart-service listening on port ${PORT}`);
});

process.on("SIGTERM", () => {
  console.log("SIGTERM received, shutting down");
  server.close(() => process.exit(0));
});
