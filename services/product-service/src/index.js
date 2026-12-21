const express = require("express");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3003;

const products = [
  { id: 1, name: "Wireless Mouse", price: 25.5, stock: 120 },
  { id: 2, name: "Mechanical Keyboard", price: 80, stock: 45 },
  { id: 3, name: "USB-C Hub", price: 35, stock: 78 },
];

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
  res.json({ status: "UP", service: "product-service" });
});

app.get("/products", (req, res) => {
  res.json(products);
});

app.get("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({ error: "product not found" });
  }
  res.json(product);
});

app.post("/products", (req, res) => {
  const { name, price, stock } = req.body;
  if (!name || price === undefined) {
    return res.status(400).json({ error: "name and price required" });
  }
  const product = {
    id: products.length + 1,
    name,
    price,
    stock: stock || 0,
  };
  products.push(product);
  res.status(201).json(product);
});

const server = app.listen(PORT, () => {
  console.log(`product-service listening on port ${PORT}`);
});

process.on("SIGTERM", () => {
  console.log("SIGTERM received, shutting down");
  server.close(() => process.exit(0));
});
