import React, { useState } from "react";
import { Layout } from "@/components/Layout";
import { availableSkillBadges } from "@/lib/mockData";
import { Briefcase, MapPin, Loader, CheckCircle, AlertCircle } from "lucide-react";

export default function PostJob() {
  const [formData, setFormData] = useState({
    jobTitle: "",
    companyName: "",
    location: "Pristina",
    jobType: "Entry-Level",
    salary: "",
    description: "",
    requiredSkills: [] as string[],
  });

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const toggleSkillBadge = (badgeId: string) => {
    setFormData((prev) => ({
      ...prev,
      requiredSkills: prev.requiredSkills.includes(badgeId)
        ? prev.requiredSkills.filter((id) => id !== badgeId)
        : [...prev.requiredSkills, badgeId],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: string[] = [];

    if (!formData.jobTitle.trim()) newErrors.push("Job title is required");
    if (!formData.companyName.trim()) newErrors.push("Company name is required");
    if (!formData.salary.trim()) newErrors.push("Salary is required");
    if (!formData.description.trim()) newErrors.push("Job description is required");
    if (formData.requiredSkills.length === 0) newErrors.push("Select at least one required skill badge");

    if (newErrors.length > 0) {
      setErrors(newErrors);
      return;
    }

    // Submit successful
    setSubmitted(true);
    setErrors([]);
  };

  const selectedSkillNames = availableSkillBadges
    .filter((badge) => formData.requiredSkills.includes(badge.id))
    .map((badge) => badge.name);

  if (submitted) {
    return (
      <Layout>
        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl shadow-lg p-12 text-center border-2 border-emerald-500">
            <CheckCircle size={64} className="text-emerald-600 mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Job Posted Successfully! 🎉</h2>
            <p className="text-xl text-gray-700 mb-8">
              Your job posting is now live on KosPath. Students with matching skills will see your opportunity.
            </p>

            <div className="bg-white rounded-lg p-8 mb-8 text-left">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Posted Job Summary</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600 font-semibold">JOB TITLE</p>
                  <p className="text-lg font-bold text-gray-900">{formData.jobTitle}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-semibold">COMPANY</p>
                  <p className="text-lg font-bold text-gray-900">{formData.companyName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-semibold">LOCATION</p>
                  <p className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <MapPin size={18} className="text-emerald-600" />
                    {formData.location}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-semibold">SALARY</p>
                  <p className="text-lg font-bold text-emerald-600">{formData.salary}/month</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-semibold">REQUIRED SKILL BADGES</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedSkillNames.map((skill) => (
                      <span
                        key={skill}
                        className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-emerald-50 border-l-4 border-emerald-600 rounded-lg p-6 mb-8 text-left">
              <h4 className="font-bold text-emerald-900 mb-2">💡 What Happens Next?</h4>
              <ul className="space-y-2 text-sm text-emerald-900">
                <li>✓ Your job is visible to all students in {formData.location} municipality</li>
                <li>✓ Students with matching skill badges will see your posting as a recommended opportunity</li>
                <li>✓ You'll receive notifications when interested students apply</li>
                <li>✓ Use KosPath's verified skill data to make confident hiring decisions</li>
              </ul>
            </div>

            <button
              onClick={() => {
                setSubmitted(false);
                setFormData({
                  jobTitle: "",
                  companyName: "",
                  location: "Pristina",
                  jobType: "Entry-Level",
                  salary: "",
                  description: "",
                  requiredSkills: [],
                });
              }}
              className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg font-bold hover:shadow-lg transition"
            >
              Post Another Job
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
              <Briefcase size={28} className="text-emerald-600" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Post a Job</h1>
              <p className="text-gray-600">Connect directly with verified Kosovo talent</p>
            </div>
          </div>
        </div>

        {/* Error Messages */}
        {errors.length > 0 && (
          <div className="mb-6 bg-red-50 border-l-4 border-red-500 rounded-lg p-6">
            <div className="flex items-start gap-3">
              <AlertCircle size={24} className="text-red-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-red-900 mb-2">Please fix the following errors:</h3>
                <ul className="space-y-1">
                  {errors.map((error, idx) => (
                    <li key={idx} className="text-sm text-red-800">
                      • {error}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Job Details */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Job Details</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Job Title *</label>
                <input
                  type="text"
                  name="jobTitle"
                  value={formData.jobTitle}
                  onChange={handleInputChange}
                  placeholder="e.g., Junior Web Developer, UI/UX Designer"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Company Name *</label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleInputChange}
                  placeholder="e.g., Tech Startup Prizren"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Location *</label>
                  <select
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  >
                    <option value="Pristina">Pristina</option>
                    <option value="Prizren">Prizren</option>
                    <option value="Peja">Peja</option>
                    <option value="Gjakova">Gjakova</option>
                    <option value="Mitrovica">Mitrovica</option>
                    <option value="Ferizaj">Ferizaj</option>
                    <option value="Vushtrri">Vushtrri</option>
                    <option value="Kline">Kline</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Job Type *</label>
                  <select
                    name="jobType"
                    value={formData.jobType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  >
                    <option value="Internship">Internship</option>
                    <option value="Entry-Level">Entry-Level</option>
                    <option value="Mid-Level">Mid-Level</option>
                    <option value="Contract">Contract</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Monthly Salary (€) *</label>
                <input
                  type="text"
                  name="salary"
                  value={formData.salary}
                  onChange={handleInputChange}
                  placeholder="e.g., €500-700"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Job Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe the role, responsibilities, and what makes this opportunity exciting..."
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Required Skill Badges */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Required Skill Badges *</h2>
            <p className="text-gray-600 mb-6">
              Select the verified skill badges that candidates must have. Students with these badges will see your job as a perfect match.
            </p>

            {/* Skills by Category */}
            <div className="space-y-8">
              {["Backend", "Frontend", "Design", "Infrastructure", "Cloud", "Marketing", "General"].map((category) => {
                const categoryBadges = availableSkillBadges.filter((badge) => badge.category === category);
                if (categoryBadges.length === 0) return null;

                return (
                  <div key={category}>
                    <h3 className="text-lg font-bold text-gray-800 mb-4">{category}</h3>
                    <div className="grid md:grid-cols-2 gap-3">
                      {categoryBadges.map((badge) => (
                        <label
                          key={badge.id}
                          className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition hover:bg-emerald-50"
                          style={{
                            borderColor: formData.requiredSkills.includes(badge.id) ? "#10b981" : "#e5e7eb",
                            backgroundColor: formData.requiredSkills.includes(badge.id) ? "#f0fdf4" : "white",
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={formData.requiredSkills.includes(badge.id)}
                            onChange={() => toggleSkillBadge(badge.id)}
                            className="w-5 h-5 accent-emerald-600"
                          />
                          <span className="font-semibold text-gray-900">{badge.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Selected Skills Summary */}
            {formData.requiredSkills.length > 0 && (
              <div className="mt-8 p-6 bg-emerald-50 border-2 border-emerald-300 rounded-lg">
                <h4 className="font-bold text-emerald-900 mb-3">Selected Required Skills ({formData.requiredSkills.length})</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedSkillNames.map((skill) => (
                    <span
                      key={skill}
                      className="inline-block px-4 py-2 bg-emerald-600 text-white rounded-full text-sm font-semibold"
                    >
                      ✓ {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex gap-4">
            <button
              type="submit"
              className="flex-1 flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg font-bold hover:shadow-lg transition"
            >
              Post Job on KosPath
            </button>
            <button
              type="button"
              onClick={() =>
                setFormData({
                  jobTitle: "",
                  companyName: "",
                  location: "Pristina",
                  jobType: "Entry-Level",
                  salary: "",
                  description: "",
                  requiredSkills: [],
                })
              }
              className="px-8 py-4 border-2 border-gray-300 text-gray-900 rounded-lg font-bold hover:bg-gray-50 transition"
            >
              Clear
            </button>
          </div>
        </form>

        {/* Info Box */}
        <div className="mt-8 p-6 bg-blue-50 border-l-4 border-blue-500 rounded-lg">
          <p className="text-sm text-blue-900">
            <span className="font-bold">💡 Tip:</span> When you select skill badges, your job posting will only appear to students who have verified those skills from their institutions or verified online courses. This ensures you're connecting with pre-qualified candidates.
          </p>
        </div>
      </div>
    </Layout>
  );
}
