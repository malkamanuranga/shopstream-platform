const express = require("express");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3007;

const stock = {
  1: { productId: 1, quantity: 120 },
  2: { productId: 2, quantity: 45 },
  3: { productId: 3, quantity: 78 },
};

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
  res.json({ status: "UP", service: "inventory-service" });
});

app.get("/inventory", (req, res) => {
  res.json(Object.values(stock));
});

app.get("/inventory/:productId", (req, res) => {
  const item = stock[req.params.productId];
  if (!item) {
    return res.status(404).json({ error: "product not found" });
  }
  res.json(item);
});

app.put("/inventory/:productId", (req, res) => {
  const { quantity } = req.body;
  if (quantity === undefined || quantity < 0) {
    return res.status(400).json({ error: "valid quantity required" });
  }
  const productId = Number(req.params.productId);
  stock[productId] = { productId, quantity };
  res.json(stock[productId]);
});

const server = app.listen(PORT, () => {
  console.log(`inventory-service listening on port ${PORT}`);
});

process.on("SIGTERM", () => {
  console.log("SIGTERM received, shutting down");
  server.close(() => process.exit(0));
});
