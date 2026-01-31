const EnrichedJob = require("../models/EnrichedJob");
const Student = require("../models/Student");

function computeMatchScore(student, job) {
  let score = 0;

  // 🔹 Skill Match (60%)
  const commonSkills = student.skills.filter(skill =>
    job.skills.includes(skill)
  );

  const skillScore =
    (commonSkills.length / Math.max(job.skills.length, 1)) * 60;

  score += skillScore;

  // 🔹 Domain Match (20%)
  if (student.preferredDomains.includes(job.domain)) {
    score += 20;
  }

  // 🔹 CGPA Fit (20%)
  if (student.cgpa >= 7.0) score += 20;
  else if (student.cgpa >= 6.0) score += 10;

  return Math.round(score);
}

async function matchJobsForStudent(studentId) {
  const student = await Student.findById(studentId);
  if (!student) throw new Error("Student not found");

  const jobs = await EnrichedJob.find();

  const matches = jobs.map(job => {
    const score = computeMatchScore(student, job);

    return {
      jobId: job._id,
      score,
      matchedSkills: student.skills.filter(s => job.skills.includes(s)),
      domain: job.domain,
      jobType: job.jobType
    };
  });

  return matches
    .filter(m => m.score > 30)        // threshold
    .sort((a, b) => b.score - a.score);
}

module.exports = matchJobsForStudent;
