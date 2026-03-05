import express from "express";
const router = express.Router();

// placeholder booking route
router.get("/", (req, res) => {
  res.json({ message: "booking route works" });
});

export default router;
