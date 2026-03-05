import express from "express";
const router = express.Router();

// GET /api/fleet/ - list all fleet items (placeholder)
router.get("/", (req, res) => {
  res.json([{ id: 1, name: "Sample Vehicle" }]);
});

export default router;
