// SGPA and CGPA counting the subjects that still have backlogs.
//
// JNTUH stores a failed subject (F, Ab, -) with 0 credits, so credits and
// semesterCredits are the credits earned. The backend also sends maxCredits,
// semesterMaxCredits and totalMaxCredits, which include the failed subjects'
// real credits, and works out SGPAWithBacklogs and CGPAWithBacklogs from them:
// grade points / max credits, with each backlog counted as 0. JNTUH itself
// awards no SGPA or CGPA until every backlog is cleared, so the page labels
// these "with backlogs". They are never worked out here from credits, which
// would leave the failed subjects out and give a number that is too high.

const gpa = (value: unknown) => {
  const n = typeof value === "number" ? value : parseFloat(String(value ?? ""));
  return Number.isFinite(n) && n > 0 ? n.toFixed(2) : null;
};

export const semesterGpaWithBacklogs = (semester: Record<string, any>) =>
  gpa(semester.SGPAWithBacklogs);

export const cgpaWithBacklogs = (results: Record<string, any>) =>
  gpa(results.CGPAWithBacklogs);

// What a subject is worth in credits, failed or not.
export const subjectMaxCredits = (subject: Record<string, any>) =>
  Number(subject.maxCredits ?? subject.credits) || 0;
