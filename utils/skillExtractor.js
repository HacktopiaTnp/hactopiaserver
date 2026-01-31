const SKILLS = [
  "c++",
  "java",
  "python",
  "dsa",
  "oops",
  "react",
  "reactjs",
  "node",
  "node.js",
  "mongodb",
  "mongo",
  "sql",
  "nosql",
  "html",
  "css",
  "javascript",
  "js",
  "typescript",
  "mern",
  "express",
  "git",
  "linux",
  "aws",
  "docker",
  "kubernetes",
  "machine learning",
  "ml",
  "deep learning",
  "data analysis",
  "analytics",
  "power bi",
  "excel",
  "web development",
  "frontend",
  "backend",
  "full stack"
];

function normalizeSkill(skill) {
  if (skill === "js") return "JavaScript";
  if (skill === "node.js") return "Node";
  if (skill === "mongo") return "MongoDB";
  if (skill === "ml") return "Machine Learning";
  return skill
    .split(" ")
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function extractSkills(text = "") {
  const found = new Set();
  const normalizedText = text.toLowerCase();

  for (const skill of SKILLS) {
    if (normalizedText.includes(skill)) {
      found.add(normalizeSkill(skill));
    }
  }

  return Array.from(found);
}

module.exports = extractSkills;
