const express = require("express");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3002;

const users = [
  { id: 1, name: "Nimal Perera", email: "nimal@example.com" },
  { id: 2, name: "Kamala Silva", email: "kamala@example.com" },
];

app.get("/health", (req, res) => {
  res.json({ status: "UP", service: "user-service" });
});

app.get("/users", (req, res) => {
  res.json(users);
});

app.get("/users/:id", (req, res) => {
  const user = users.find((u) => u.id === Number(req.params.id));
  if (!user) {
    return res.status(404).json({ error: "user not found" });
  }
  res.json(user);
});

app.post("/users", (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: "name and email required" });
  }
  const user = { id: users.length + 1, name, email };
  users.push(user);
  res.status(201).json(user);
});

app.listen(PORT, () => {
  console.log(`user-service listening on port ${PORT}`);
});