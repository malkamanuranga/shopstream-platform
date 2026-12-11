const express = require("express");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3001;

app.get("/health", (req, res) => {
  res.json({ status: "UP", service: "auth-service" });
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: "username and password required" });
  }
  res.json({ token: "demo-token-" + username });
});

app.listen(PORT, () => {
  console.log(`auth-service listening on port ${PORT}`);
});
