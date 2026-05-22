// Simple skill matching algorithm for hackathon demo

import { mockJobOpenings, mockStudents } from "./mockData";

export interface MatchResult {
  jobId: string;
  matchScore: number;
  matchedSkills: string[];
  missingSkills: string[];
  relevanceReason: string;
}

export const calculateSkillMatch = (
  studentId: string,
  jobId: string
): MatchResult | null => {
  const student = mockStudents.find((s) => s.id === studentId);
  const job = mockJobOpenings.find((j) => j.id === jobId);

  if (!student || !job) return null;

  // Get all student skills (verified + self-reported)
  const studentSkillNames = [
    ...student.verifiedBadges.map((b) => b.name),
    ...student.selfReportedSkills.map((s) => s.name),
  ];

  // Simple keyword/tag matching
  const matchedSkills: string[] = [];
  const missingSkills: string[] = [];

  job.requiredSkills.forEach((requiredSkill) => {
    const isMatched = studentSkillNames.some((studentSkill) =>
      studentSkill.toLowerCase().includes(requiredSkill.toLowerCase()) ||
      requiredSkill.toLowerCase().includes(studentSkill.toLowerCase())
    );

    if (isMatched) {
      matchedSkills.push(requiredSkill);
    } else {
      missingSkills.push(requiredSkill);
    }
  });

  // Calculate match score (percentage of required skills matched)
  const matchScore = Math.round(
    (matchedSkills.length / job.requiredSkills.length) * 100
  );

  // Only return jobs with at least 40% match
  if (matchScore < 40) {
    return null;
  }

  const relevanceReasons = [];
  if (matchScore === 100) {
    relevanceReasons.push("Perfect skill match");
  } else if (matchScore >= 80) {
    relevanceReasons.push("Strong match with most required skills");
  } else {
    relevanceReasons.push(`${matchScore}% skill match - good opportunity to grow`);
  }

  // Check location preference bonus
  if (student.city === job.location) {
    relevanceReasons.push("Local opportunity in your city");
  }

  return {
    jobId,
    matchScore,
    matchedSkills,
    missingSkills,
    relevanceReason: relevanceReasons.join(" • "),
  };
};

export const getStudentRecommendations = (
  studentId: string
): Array<MatchResult & { job: any }> => {
  const recommendations: Array<MatchResult & { job: any }> = [];

  mockJobOpenings.forEach((job) => {
    const match = calculateSkillMatch(studentId, job.id);
    if (match) {
      recommendations.push({
        ...match,
        job,
      });
    }
  });

  // Sort by match score (descending)
  return recommendations.sort((a, b) => b.matchScore - a.matchScore);
};

export const getStudentSkillGaps = (studentId: string) => {
  const student = mockStudents.find((s) => s.id === studentId);
  if (!student) return null;

  const recommendations = getStudentRecommendations(studentId);

  // Aggregate missing skills across all recommendations
  const allMissingSkills = new Set<string>();
  recommendations.forEach((rec) => {
    rec.missingSkills.forEach((skill) => allMissingSkills.add(skill));
  });

  return Array.from(allMissingSkills);
};
