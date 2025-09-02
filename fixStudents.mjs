import fs from "fs";

// Read the raw data
const raw = fs.readFileSync("students.json", "utf-8");
let data = JSON.parse(raw);

// Ensure it's an array (if your file is wrapped in { students: [...] })
if (!Array.isArray(data) && data.students) {
  data = data.students;
}

// Function to rename keys nicely
function normalizeKey(key) {
  return key
    .trim()
    .replace(/\s+/g, "_")       // Replace spaces with underscores
    .replace(/\./g, "")         // Remove dots
    .replace(/#/g, "No");       // Replace '#' with 'No'
}

const cleaned = data.map((student) => {
  const obj = {};
  for (const key in student) {
    if (key === "" || student[key] === null) continue; // Drop empty keys
    obj[normalizeKey(key)] = student[key];             // Normalize keys
  }
  return obj;
});

// Save cleaned data
fs.writeFileSync("students_clean.json", JSON.stringify(cleaned, null, 2), "utf-8");

console.log(`✅ Cleaned ${cleaned.length} student records and saved to students_clean.json`);
