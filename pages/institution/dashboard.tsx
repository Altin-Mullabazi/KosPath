import React, { useMemo } from "react";
import Link from "next/link";
import { Layout } from "@/components/Layout";
import { municipalityDemand, mockStudents, mockJobOpenings } from "@/lib/mockData";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { TrendingUp, Users, Briefcase, AlertCircle } from "lucide-react";

export default function InstitutionDashboard() {
  const prizrenData = municipalityDemand[0];
  const pristinaData = municipalityDemand[1];

  // Process data for charts
  const prizrenChartData = [
    {
      skill: "Web Dev",
      demand: prizrenData.demandedSkills["Web Development"],
      supply:
        prizrenData.graduateSkills["Web Development"],
    },
    {
      skill: "UI/UX",
      demand: prizrenData.demandedSkills["UI/UX Design"],
      supply:
        prizrenData.graduateSkills["UI/UX Design"],
    },
    {
      skill: "IT Fund.",
      demand: prizrenData.demandedSkills["IT Fundamentals"],
      supply:
        prizrenData.graduateSkills["IT Fundamentals"],
    },
    {
      skill: "Marketing",
      demand: prizrenData.demandedSkills["Digital Marketing"],
      supply:
        prizrenData.graduateSkills["Digital Marketing"],
    },
  ];

  const pristinaChartData = [
    {
      skill: "Java",
      demand: pristinaData.demandedSkills["Java Programming"],
      supply:
        pristinaData.graduateSkills["Java Programming"],
    },
    {
      skill: "Cloud",
      demand: pristinaData.demandedSkills["Cloud Computing"],
      supply:
        pristinaData.graduateSkills["Cloud Computing"],
    },
    {
      skill: "Network",
      demand: pristinaData.demandedSkills["Network Administration"],
      supply:
        pristinaData.graduateSkills["Network Administration"],
    },
    {
      skill: "Database",
      demand: pristinaData.demandedSkills["Database Design"],
      supply:
        pristinaData.graduateSkills["Database Design"],
    },
  ];

  const unemployedStudents = mockStudents.filter((s) => s.unemployed).length;
  const totalJobs = mockJobOpenings.length;
  const fillRate = Math.round((unemployedStudents / totalJobs) * 100);

  const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444"];

  return (
    <Layout userType="institution">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Kosovo Labor Market Analytics
        </h1>
        <p className="text-gray-700">
          Real-time supply-demand analysis for municipalities and employment agencies
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
          <div className="flex items-center gap-3">
            <Users size={24} className="text-blue-600" />
            <div>
              <p className="text-sm text-gray-600">Available Graduates</p>
              <p className="text-2xl font-bold text-gray-900">
                {unemployedStudents}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
          <div className="flex items-center gap-3">
            <Briefcase size={24} className="text-green-600" />
            <div>
              <p className="text-sm text-gray-600">Open Positions</p>
              <p className="text-2xl font-bold text-gray-900">{totalJobs}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
          <div className="flex items-center gap-3">
            <TrendingUp size={24} className="text-purple-600" />
            <div>
              <p className="text-sm text-gray-600">Potential Fill Rate</p>
              <p className="text-2xl font-bold text-gray-900">{fillRate}%</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500">
          <div className="flex items-center gap-3">
            <AlertCircle size={24} className="text-orange-600" />
            <div>
              <p className="text-sm text-gray-600">Retention Risk</p>
              <p className="text-2xl font-bold text-gray-900">High</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Charts */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* Prizren Supply vs Demand */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">
            Prizren: Skill Supply vs. Demand
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={prizrenChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="skill" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="demand" fill="#EF4444" name="Market Demand" />
              <Bar dataKey="supply" fill="#10B981" name="Graduate Supply" />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 p-4 bg-amber-50 border-l-4 border-amber-500 rounded-lg">
            <p className="text-sm text-amber-900">
              <span className="font-bold">Insight:</span> Prizren has moderate talent supply but high demand for web developers and UI/UX designers.
            </p>
          </div>
        </div>

        {/* Pristina Supply vs Demand */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">
            Pristina: Skill Supply vs. Demand
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={pristinaChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="skill" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="demand" fill="#EF4444" name="Market Demand" />
              <Bar dataKey="supply" fill="#10B981" name="Graduate Supply" />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 p-4 bg-amber-50 border-l-4 border-amber-500 rounded-lg">
            <p className="text-sm text-amber-900">
              <span className="font-bold">Insight:</span> Pristina has critical demand for Java and Cloud engineers, with limited local supply.
            </p>
          </div>
        </div>
      </div>

      {/* Municipality Profiles */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* Prizren Card */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl shadow-lg p-8 border-l-4 border-purple-600">
          <h3 className="text-2xl font-bold text-purple-900 mb-4">Prizren Municipality</h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-purple-900 font-semibold mb-2">Available Graduates</p>
              <div className="flex items-end gap-2">
                <div className="text-3xl font-bold text-purple-600">15</div>
                <p className="text-sm text-purple-900">(60% graduation rate)</p>
              </div>
            </div>
            <div>
              <p className="text-sm text-purple-900 font-semibold mb-2">Open Positions</p>
              <div className="flex items-end gap-2">
                <div className="text-3xl font-bold text-purple-600">5</div>
                <p className="text-sm text-purple-900">(internships + entry-level)</p>
              </div>
            </div>
            <div className="pt-4 border-t-2 border-purple-300">
              <p className="text-sm text-purple-900">
                <span className="font-bold">Status:</span> Strong talent pool, moderate demand. Risk: Brain drain if not matched quickly.
              </p>
            </div>
          </div>
        </div>

        {/* Pristina Card */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl shadow-lg p-8 border-l-4 border-blue-600">
          <h3 className="text-2xl font-bold text-blue-900 mb-4">Pristina Municipality</h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-blue-900 font-semibold mb-2">Available Graduates</p>
              <div className="flex items-end gap-2">
                <div className="text-3xl font-bold text-blue-600">25</div>
                <p className="text-sm text-blue-900">(70% graduation rate)</p>
              </div>
            </div>
            <div>
              <p className="text-sm text-blue-900 font-semibold mb-2">Open Positions</p>
              <div className="flex items-end gap-2">
                <div className="text-3xl font-bold text-blue-600">4</div>
                <p className="text-sm text-blue-900">(junior + mid-level roles)</p>
              </div>
            </div>
            <div className="pt-4 border-t-2 border-blue-300">
              <p className="text-sm text-blue-900">
                <span className="font-bold">Status:</span> High talent surplus in tech. Urgent: Match graduates to prevent emigration.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Key Takeaways */}
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Key Takeaways for Policy</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="border-l-4 border-red-500 pl-6 py-4">
            <h4 className="font-bold text-gray-900 mb-2">🚨 Urgent Issue</h4>
            <p className="text-gray-700 text-sm">
              Kosovo's talent is leaving. 25+ graduates in Pristina alone are at risk of emigration within 3 months. KosPath can match and retain 70% of them locally.
            </p>
          </div>
          <div className="border-l-4 border-orange-500 pl-6 py-4">
            <h4 className="font-bold text-gray-900 mb-2">⚡ Quick Win</h4>
            <p className="text-gray-700 text-sm">
              Implement KosPath in one municipality (Prizren recommended) as a pilot. Within 2 months, demonstrate job placements and retention metrics.
            </p>
          </div>
          <div className="border-l-4 border-green-500 pl-6 py-4">
            <h4 className="font-bold text-gray-900 mb-2">✅ Long-term Impact</h4>
            <p className="text-gray-700 text-sm">
              Scale nationwide. Connect all schools, universities, and municipalities. Create a single source of truth for Kosovo's talent and job market.
            </p>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <section className="mt-16 bg-gradient-to-r from-emerald-700 via-teal-600 to-cyan-600 rounded-2xl shadow-xl p-12 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Municipality's Talent Pipeline?</h2>
        <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
          Connect your municipality's talent to real opportunities. Prevent brain drain. Build Kosovo's economic future with data-driven matching.
        </p>
        <Link href="/schedule-demo">
          <button className="px-8 py-4 bg-white text-emerald-700 rounded-lg font-bold hover:bg-gray-100 transition shadow-lg">
            Schedule a Demo
          </button>
        </Link>
      </section>
    </Layout>
  );
}
