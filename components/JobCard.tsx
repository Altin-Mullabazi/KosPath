import React from "react";
import { MapPin, Briefcase, CheckCircle, AlertCircle, TrendingUp } from "lucide-react";

interface JobCardProps {
  job: any;
  matchScore: number;
  matchedSkills: string[];
  missingSkills: string[];
  relevanceReason: string;
}

export const JobCard: React.FC<JobCardProps> = ({
  job,
  matchScore,
  matchedSkills,
  missingSkills,
  relevanceReason,
}) => {
  const getMatchColor = () => {
    if (matchScore === 100) return "bg-green-100 text-green-800 border-green-300";
    if (matchScore >= 80) return "bg-blue-100 text-blue-800 border-blue-300";
    return "bg-yellow-100 text-yellow-800 border-yellow-300";
  };

  const getDemandColor = () => {
    if (job.demand === "Very High") return "bg-red-100 text-red-800";
    if (job.demand === "High") return "bg-orange-100 text-orange-800";
    return "bg-yellow-100 text-yellow-800";
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all border-l-4 border-blue-500">
      <div className="p-6">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 mb-1">{job.title}</h3>
            <p className="text-gray-600 flex items-center gap-2">
              <Briefcase size={16} />
              {job.company}
            </p>
          </div>
          <div className={`px-4 py-2 rounded-lg font-bold text-lg border-2 ${getMatchColor()}`}>
            {matchScore}%
          </div>
        </div>

        {/* Location & Type */}
        <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
          <span className="flex items-center gap-1">
            <MapPin size={16} />
            {job.location}
          </span>
          <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-medium">
            {job.type}
          </span>
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${getDemandColor()}`}>
            {job.demand} Demand
          </span>
        </div>

        {/* Match Reason */}
        <div className="mb-4 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
          <p className="text-sm text-blue-900 font-medium">{relevanceReason}</p>
        </div>

        {/* Matched Skills */}
        {matchedSkills.length > 0 && (
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle size={16} className="text-green-600" />
              <p className="text-sm font-semibold text-green-700">
                Matched Skills ({matchedSkills.length})
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {matchedSkills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium"
                >
                  ✓ {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Missing Skills */}
        {missingSkills.length > 0 && (
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle size={16} className="text-amber-600" />
              <p className="text-sm font-semibold text-amber-700">
                Skills to Learn ({missingSkills.length})
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {missingSkills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Description */}
        <p className="text-gray-700 text-sm mb-4">{job.description}</p>

        {/* Footer */}
        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
          <div className="text-lg font-bold text-blue-600">{job.salary}</div>
          <button className="px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-medium hover:shadow-lg transition">
            Apply Now
          </button>
        </div>
      </div>
    </div>
  );
};
