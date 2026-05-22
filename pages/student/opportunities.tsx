import React, { useMemo } from "react";
import { useRouter } from "next/router";
import { Layout } from "@/components/Layout";
import { JobCard } from "@/components/JobCard";
import { mockStudents } from "@/lib/mockData";
import { getStudentRecommendations, getStudentSkillGaps } from "@/lib/matchingEngine";
import { Briefcase, AlertCircle, TrendingUp, Zap } from "lucide-react";

export default function StudentOpportunities() {
  const router = useRouter();
  const studentId = (router.query.student as string) || "student-001";

  const student = useMemo(() => {
    return mockStudents.find((s) => s.id === studentId) || mockStudents[0];
  }, [studentId]);

  const recommendations = useMemo(() => {
    return getStudentRecommendations(studentId);
  }, [studentId]);

  const skillGaps = useMemo(() => {
    return getStudentSkillGaps(studentId) || [];
  }, [studentId]);

  const averageMatch = useMemo(() => {
    if (recommendations.length === 0) return 0;
    const sum = recommendations.reduce((acc, rec) => acc + rec.matchScore, 0);
    return Math.round(sum / recommendations.length);
  }, [recommendations]);

  return (
    <Layout userType="student" currentUser={student}>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Job Matches for {student.name}
        </h1>
        <p className="text-gray-700">
          Based on verified skills from {student.major} at{" "}
          <span className="font-semibold">University of {student.city}</span>
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
          <div className="flex items-center gap-3">
            <Briefcase size={24} className="text-blue-600" />
            <div>
              <p className="text-sm text-gray-600">Matching Jobs</p>
              <p className="text-2xl font-bold text-gray-900">
                {recommendations.length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
          <div className="flex items-center gap-3">
            <TrendingUp size={24} className="text-green-600" />
            <div>
              <p className="text-sm text-gray-600">Avg Match Score</p>
              <p className="text-2xl font-bold text-gray-900">{averageMatch}%</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
          <div className="flex items-center gap-3">
            <Zap size={24} className="text-purple-600" />
            <div>
              <p className="text-sm text-gray-600">Best Match</p>
              <p className="text-2xl font-bold text-gray-900">
                {recommendations.length > 0 ? recommendations[0].matchScore : 0}%
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500">
          <div className="flex items-center gap-3">
            <AlertCircle size={24} className="text-orange-600" />
            <div>
              <p className="text-sm text-gray-600">Skills to Learn</p>
              <p className="text-2xl font-bold text-gray-900">
                {skillGaps.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Skill Gaps Alert */}
      {skillGaps.length > 0 && (
        <div className="mb-8 bg-amber-50 border-l-4 border-amber-500 rounded-lg p-6">
          <div className="flex gap-4">
            <AlertCircle size={24} className="text-amber-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-amber-900 mb-2">
                Skills to Accelerate Your Career
              </h3>
              <p className="text-sm text-amber-900 mb-3">
                Consider learning these skills to match more job opportunities:
              </p>
              <div className="flex flex-wrap gap-2">
                {skillGaps.slice(0, 8).map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-amber-200 text-amber-900 rounded-full text-xs font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Job Listings */}
      <div className="space-y-6">
        {recommendations.length > 0 ? (
          recommendations.map((rec) => (
            <JobCard
              key={rec.jobId}
              job={rec.job}
              matchScore={rec.matchScore}
              matchedSkills={rec.matchedSkills}
              missingSkills={rec.missingSkills}
              relevanceReason={rec.relevanceReason}
            />
          ))
        ) : (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <Briefcase size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              No matches yet
            </h3>
            <p className="text-gray-700 mb-4">
              Your skills don't quite match current openings, but that's okay! Focus on learning the in-demand skills above to open up more opportunities.
            </p>
          </div>
        )}
      </div>

      {/* How It Works */}
      <section className="mt-16 bg-blue-50 rounded-xl shadow-lg p-8 border-l-4 border-blue-600">
        <h3 className="text-2xl font-bold text-blue-900 mb-4">How KosPath Matching Works</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <div className="text-3xl font-bold text-blue-600 mb-2">1</div>
            <h4 className="font-bold text-blue-900 mb-2">Verify Your Skills</h4>
            <p className="text-blue-800 text-sm">
              Your passport pulls verified skills directly from your school records—no CV inflation.
            </p>
          </div>
          <div>
            <div className="text-3xl font-bold text-blue-600 mb-2">2</div>
            <h4 className="font-bold text-blue-900 mb-2">Match with Opportunities</h4>
            <p className="text-blue-800 text-sm">
              Our algorithm matches your skills to real jobs and internships in your city.
            </p>
          </div>
          <div>
            <div className="text-3xl font-bold text-blue-600 mb-2">3</div>
            <h4 className="font-bold text-blue-900 mb-2">Apply & Get Hired</h4>
            <p className="text-blue-800 text-sm">
              Apply with one click. Employers see your verified profile. You stay in Kosovo.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
