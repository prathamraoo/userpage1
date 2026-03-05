import express from "express";
const router = express.Router();

// in-memory user store for demo purposes (replace with mongoose model in real app)
const users = [];

// register a new user
router.post("/register", (req, res) => {
  const { username, email, password, phone } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  if (users.some((u) => u.username === username)) {
    return res.status(409).json({ error: "Username already exists" });
  }
  users.push({ username, email, password, phone });
  res.json({ message: "Registration successful" });
});

// simple login endpoint (does not hash for demo)
router.post("/login", (req, res) => {
  const { username, password } = req.body;
  const user = users.find((u) => u.username === username && u.password === password);
  if (!user) {
    return res.status(401).json({ error: "Invalid username or password" });
  }
  // return a fake token for the client to store
  res.json({ token: "fake-jwt-token", user });
});

// GET /api/users/ - list all users (for debugging)
router.get("/", (req, res) => {
  res.json(users);
});

export default router;
