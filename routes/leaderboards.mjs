import express from "express";
import { studentModel } from "../db.mjs";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { semester, department, limit = 10 } = req.query;

    const filter = {};
    if (semester) filter.Semester = semester;
    if (department) filter.Department = department;

    const leaderboard = await studentModel
      .find(filter)
      .sort({ CGPA: -1 })
      .limit(parseInt(limit));

    res.json({ leaderboard });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
