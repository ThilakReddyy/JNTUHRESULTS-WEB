// SGPA and CGPA counting the subjects that still have backlogs.
//
// The backend gives a failed subject (F, Ab, -) its real credits and counts
// them in semesterCredits and credits, while semesterGrades and grades
// (grade points x credits) get nothing for it. So grade points / credits is
// the GPA with the backlogs counted as 0. JNTUH itself awards no SGPA or CGPA
// until every backlog is cleared, so the page labels this "with backlogs".

const toNumber = (value: unknown) => {
  const n = typeof value === "number" ? value : parseFloat(String(value ?? ""));
  return Number.isFinite(n) ? n : 0;
};

// toFixed(2) rounds the same way as the backend's round(grades / credits, 2).
export function gpaWithBacklogs(grades: unknown, credits: unknown) {
  const c = toNumber(credits);
  if (c <= 0) return null;
  return (toNumber(grades) / c).toFixed(2);
}

export const semesterGpaWithBacklogs = (semester: Record<string, any>) =>
  gpaWithBacklogs(semester.semesterGrades, semester.semesterCredits);
