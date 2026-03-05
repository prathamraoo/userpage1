import express from "express";
const router = express.Router();

// placeholder flight route
router.get("/", (req, res) => {
  res.json({ message: "flight route works" });
});

export default router;
