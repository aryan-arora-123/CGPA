// File: routes/students.mjs
import express from "express";
import { studentModel } from "../db.mjs";

const router = express.Router();

// GET /api/students - Fetches a list of students with filtering, sorting, and pagination
router.get("/", async (req, res) => {
  try {
    let {
      search,
      department,
      semester,
      sortBy = "CGPA",
      order = "desc",
      page = 1,
      limit = 10,
    } = req.query;

    const filter = {};

    if (search) {
      filter.$or = [
        { Student_Name: { $regex: search, $options: "i" } },
        { Registration_Number: { $regex: search, $options: "i" } },
      ];
    }

    if (department) filter.Department = department;
    if (semester) filter.Semester = semester;

    const sortOrder = order === "asc" ? 1 : -1;
    const sortOptions = { [sortBy]: sortOrder };

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const students = await studentModel
      .find(filter)
      .sort(sortOptions)
      .skip(skip)
      .limit(limitNum)
      .lean(); // Use .lean() for faster read-only queries

    const total = await studentModel.countDocuments(filter);

    res.json({
      students,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
    });
  } catch (err) {
    console.error("❌ Error fetching students:", err);
    res.status(500).json({ error: "Server error while fetching students" });
  }
});

// GET /api/students/filters - Get distinct values for filter dropdowns
router.get("/filters", async (req, res) => {
  try {
    const semesters = await studentModel.distinct("Semester");
    const departments = await studentModel.distinct("Department");
    res.json({ semesters, departments });
  } catch (err) {
    console.error("❌ Error fetching filters:", err);
    res.status(500).json({ error: "Server error while fetching filters" });
  }
});

// GET /api/students/stats - Get dashboard statistics
router.get("/stats", async (req, res) => {
  try {
    const [totalStudents, avgCGPAResult, topPerformers, departmentCount] =
      await Promise.all([
        studentModel.countDocuments(),
        studentModel.aggregate([
          { $group: { _id: null, avgCGPA: { $avg: "$CGPA" } } },
        ]),
        studentModel.countDocuments({ CGPA: { $gte: 9.0 } }),
        studentModel.distinct("Department").then((depts) => depts.length),
      ]);

    const avgCGPA =
      avgCGPAResult.length > 0
        ? parseFloat(avgCGPAResult[0].avgCGPA.toFixed(2))
        : 0;

    res.json({
      totalStudents,
      avgCGPA,
      topPerformers,
      departmentCount,
    });
  } catch (error) {
    console.error("❌ Error fetching stats:", error);
    res.status(500).json({
      error: "Server error while fetching stats",
      message: error.message,
    });
  }
});

export default router;