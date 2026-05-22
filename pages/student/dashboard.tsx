import React, { useMemo } from "react";
import { useRouter } from "next/router";
import { Layout } from "@/components/Layout";
import { SkillBadge } from "@/components/SkillBadge";
import { mockStudents, mockEducationalInstitutions, careerMilestones } from "@/lib/mockData";
import {
  Award,
  BookOpen,
  MapPin,
  Calendar,
  GraduationCap,
  TrendingUp,
  ArrowRight,
  CheckCircle,
  Clock,
} from "lucide-react";
import Link from "next/link";

export default function StudentDashboard() {
  const router = useRouter();
  const studentId = (router.query.student as string) || "student-001";

  const student = useMemo(() => {
    return mockStudents.find((s) => s.id === studentId) || mockStudents[0];
  }, [studentId]);

  const institution = useMemo(() => {
    return mockEducationalInstitutions.find((i) => i.id === student.institutionId);
  }, [student.institutionId]);

  const totalSkills = student.verifiedBadges.length + student.selfReportedSkills.length;

  return (
    <Layout userType="student" currentUser={student}>
      {/* Hero Banner */}
      <div className="mb-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-xl p-8 text-white">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold mb-2">{student.name}</h1>
            <p className="text-lg opacity-90 flex items-center gap-2">
              <MapPin size={20} />
              {student.city} • {institution?.name}
            </p>
            <p className="text-lg opacity-90 mt-2">
              {student.major} • Graduating {student.graduationYear}
            </p>
          </div>
          <div className="text-right">
            <div className="text-5xl font-bold">{totalSkills}</div>
            <p className="text-sm opacity-90">Total Skills</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
          <div className="flex items-center gap-3">
            <Award size={24} className="text-green-600" />
            <div>
              <p className="text-sm text-gray-600">Verified Skills</p>
              <p className="text-2xl font-bold text-gray-900">
                {student.verifiedBadges.length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
          <div className="flex items-center gap-3">
            <GraduationCap size={24} className="text-blue-600" />
            <div>
              <p className="text-sm text-gray-600">Education</p>
              <p className="text-2xl font-bold text-gray-900">
                {student.major.split(" ")[0]}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
          <div className="flex items-center gap-3">
            <BookOpen size={24} className="text-purple-600" />
            <div>
              <p className="text-sm text-gray-600">Courses</p>
              <p className="text-2xl font-bold text-gray-900">
                {student.coursesTaken.length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500">
          <div className="flex items-center gap-3">
            <TrendingUp size={24} className="text-orange-600" />
            <div>
              <p className="text-sm text-gray-600">Ready for</p>
              <p className="text-2xl font-bold text-gray-900">Jobs</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        {/* Main Panel */}
        <div className="md:col-span-2 space-y-8">
          {/* Career Milestones Section */}
          <section className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl shadow-lg p-8 border-2 border-emerald-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                <TrendingUp size={24} className="text-emerald-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Your Career Path</h2>
                <p className="text-sm text-gray-600">
                  Clear milestones to reach your career goals
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {careerMilestones[studentId as keyof typeof careerMilestones]?.map((milestone, index) => {
                const isCompleted = milestone.status === "completed";
                const isInProgress = milestone.status === "in-progress";
                
                return (
                  <div key={milestone.id} className="relative">
                    {/* Timeline connector */}
                    {index < 2 && (
                      <div className="absolute left-6 top-16 w-1 h-12 bg-emerald-300"></div>
                    )}

                    {/* Milestone card */}
                    <div className={`flex gap-4 p-4 rounded-lg border-2 transition ${
                      isCompleted
                        ? "bg-white border-green-300"
                        : isInProgress
                        ? "bg-white border-emerald-400 border-2"
                        : "bg-white border-gray-200"
                    }`}>
                      {/* Status icon */}
                      <div className="flex-shrink-0 pt-1">
                        {isCompleted ? (
                          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                            <CheckCircle size={20} className="text-white" />
                          </div>
                        ) : isInProgress ? (
                          <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center animate-pulse">
                            <Clock size={16} className="text-white" />
                          </div>
                        ) : (
                          <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-gray-900">{milestone.title}</h3>
                          <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                            isCompleted
                              ? "bg-green-100 text-green-700"
                              : isInProgress
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-gray-100 text-gray-700"
                          }`}>
                            {isCompleted ? "✓ Completed" : isInProgress ? "In Progress" : "Pending"}
                          </span>
                        </div>
                        {milestone.date && (
                          <p className="text-sm text-gray-600 mt-1 flex items-center gap-1">
                            <Calendar size={14} /> {new Date(milestone.date).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Progress Bar */}
            <div className="mt-6 p-4 bg-white rounded-lg border border-emerald-200">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold text-gray-700">Overall Progress</p>
                <p className="text-sm font-bold text-emerald-600">
                  {Math.round(
                    ((careerMilestones[studentId as keyof typeof careerMilestones]?.filter(m => m.status === "completed").length || 0) /
                      (careerMilestones[studentId as keyof typeof careerMilestones]?.length || 1)) * 100
                  )}%
                </p>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-emerald-500 to-teal-500 h-full transition-all duration-500"
                  style={{
                    width: `${Math.round(
                      ((careerMilestones[studentId as keyof typeof careerMilestones]?.filter(m => m.status === "completed").length || 0) /
                        (careerMilestones[studentId as keyof typeof careerMilestones]?.length || 1)) * 100
                    )}%`,
                  }}
                ></div>
              </div>
            </div>
          </section>

          {/* Verified Skills Section */}
          <section className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Award size={24} className="text-green-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Verified Skills</h2>
                <p className="text-sm text-gray-600">
                  Certified by {institution?.name}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {student.verifiedBadges.map((badge) => (
                <SkillBadge
                  key={badge.id}
                  name={badge.name}
                  verified={true}
                  level={badge.level}
                  source={badge.source}
                />
              ))}
            </div>

            <div className="mt-6 p-4 bg-green-50 border-l-4 border-green-500 rounded-lg">
              <p className="text-sm text-green-900">
                <span className="font-bold">Why this matters:</span> Verified skills are directly from your school records. Employers see these as trusted, official qualifications.
              </p>
            </div>
          </section>

          {/* Self-Reported Skills Section */}
          <section className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <BookOpen size={24} className="text-blue-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Additional Skills
                </h2>
                <p className="text-sm text-gray-600">
                  From online courses and personal projects
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {student.selfReportedSkills.length > 0 ? (
                student.selfReportedSkills.map((skill) => (
                  <SkillBadge
                    key={skill.id}
                    name={skill.name}
                    verified={false}
                    level={skill.level}
                  />
                ))
              ) : (
                <p className="text-gray-600">
                  No additional skills reported yet. Consider adding skills from online courses or projects!
                </p>
              )}
            </div>

            <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded-lg">
              <p className="text-sm text-blue-900">
                <span className="font-bold">Tip:</span> Add skills from Udemy, Coursera, or personal projects to expand your passport.
              </p>
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Education Info */}
          <section className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold mb-4 text-gray-900">Education</h3>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-gray-600 font-semibold">INSTITUTION</p>
                <p className="text-sm font-bold text-gray-900">{institution?.name}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 font-semibold">MAJOR</p>
                <p className="text-sm font-bold text-gray-900">{student.major}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 font-semibold">GRADUATION</p>
                <p className="text-sm font-bold text-gray-900">
                  {student.graduationYear}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-600 font-semibold">LOCATION</p>
                <p className="text-sm font-bold text-gray-900">{student.city}</p>
              </div>
            </div>
          </section>

          {/* Job Match Status */}
          <section className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl shadow-lg p-6 border-2 border-green-500">
            <h3 className="text-lg font-bold mb-4 text-green-900">Job Status</h3>
            <div className="space-y-2">
              <p className="text-sm text-green-900">
                <span className="font-bold">Available for:</span>
              </p>
              <ul className="space-y-1 text-sm text-green-800">
                <li>✓ Internships</li>
                <li>✓ Entry-Level Positions</li>
                <li>✓ Graduate Programs</li>
              </ul>
            </div>
          </section>

          {/* Call to Action */}
          <section>
            <Link
              href={`/student/opportunities?student=${studentId}`}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-bold hover:shadow-lg transition"
            >
              Find Matching Jobs <ArrowRight size={20} />
            </Link>
          </section>

          {/* Courses List */}
          <section className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold mb-4 text-gray-900">Courses Taken</h3>
            <ul className="space-y-2">
              {student.coursesTaken.map((course, idx) => (
                <li
                  key={idx}
                  className="text-sm text-gray-700 flex items-start gap-2"
                >
                  <span className="text-indigo-600 font-bold mt-0.5">•</span>
                  {course}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </Layout>
  );
}
