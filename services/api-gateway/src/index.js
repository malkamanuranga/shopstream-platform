const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

const PORT = process.env.PORT || 8080;

const routes = {
  "/api/auth": process.env.AUTH_URL || "http://localhost:3001",
  "/api/users": process.env.USER_URL || "http://localhost:3002",
  "/api/products": process.env.PRODUCT_URL || "http://localhost:3003",
  "/api/carts": process.env.CART_URL || "http://localhost:3004",
  "/api/orders": process.env.ORDER_URL || "http://localhost:3005",
  "/api/payments": process.env.PAYMENT_URL || "http://localhost:3006",
  "/api/inventory": process.env.INVENTORY_URL || "http://localhost:3007",
  "/api/notifications": process.env.NOTIFICATION_URL || "http://localhost:3008",
  "/api/analytics": process.env.ANALYTICS_URL || "http://localhost:3009",
};

app.get("/health", (req, res) => {
  res.json({ status: "UP", service: "api-gateway", routes: Object.keys(routes) });
});

Object.entries(routes).forEach(([path, target]) => {
  app.use(
    createProxyMiddleware(path, {
      target,
      changeOrigin: true,
      pathRewrite: { [`^${path}`]: "" },
    })
  );
});

app.listen(PORT, () => {
  console.log(`api-gateway listening on port ${PORT}`);
});
