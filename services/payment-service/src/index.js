const express = require("express");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3006;

const payments = [];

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
  res.json({ status: "UP", service: "payment-service" });
});

app.get("/payments", (req, res) => {
  res.json(payments);
});

app.get("/payments/:id", (req, res) => {
  const payment = payments.find((p) => p.id === Number(req.params.id));
  if (!payment) {
    return res.status(404).json({ error: "payment not found" });
  }
  res.json(payment);
});

app.post("/payments", (req, res) => {
  const { orderId, amount, method } = req.body;
  if (!orderId || !amount) {
    return res.status(400).json({ error: "orderId and amount required" });
  }
  const payment = {
    id: payments.length + 1,
    orderId,
    amount,
    method: method || "card",
    status: "PAID",
    createdAt: new Date().toISOString(),
  };
  payments.push(payment);
  res.status(201).json(payment);
});

const server = app.listen(PORT, () => {
  console.log(`payment-service listening on port ${PORT}`);
});

process.on("SIGTERM", () => {
  console.log("SIGTERM received, shutting down");
  server.close(() => process.exit(0));
});
