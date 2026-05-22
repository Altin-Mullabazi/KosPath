import React, { useState } from "react";
import { Layout } from "@/components/Layout";
import { TrendingUp, Users, Briefcase, AlertCircle } from "lucide-react";
import { mockStudents, mockJobOpenings } from "@/lib/mockData";

interface CityData {
  city: string;
  graduates: number;
  openJobs: number;
  topSkills: { skill: string; demand: number; supply: number }[];
}

const CITY_DATA: Record<string, CityData> = {
  Pristina: {
    city: "Pristina",
    graduates: 25,
    openJobs: 4,
    topSkills: [
      { skill: "Java", demand: 8, supply: 2 },
      { skill: "Cloud Computing", demand: 6, supply: 1 },
      { skill: "Python", demand: 5, supply: 3 },
      { skill: "Web Development", demand: 4, supply: 5 },
    ],
  },
  Prizren: {
    city: "Prizren",
    graduates: 15,
    openJobs: 5,
    topSkills: [
      { skill: "Web Development", demand: 6, supply: 4 },
      { skill: "UI/UX", demand: 5, supply: 2 },
      { skill: "Marketing", demand: 4, supply: 3 },
      { skill: "Python", demand: 3, supply: 2 },
    ],
  },
  Peja: {
    city: "Peja",
    graduates: 10,
    openJobs: 3,
    topSkills: [
      { skill: "Business Admin", demand: 3, supply: 2 },
      { skill: "Marketing", demand: 3, supply: 1 },
      { skill: "Customer Service", demand: 2, supply: 2 },
      { skill: "Sales", demand: 2, supply: 1 },
    ],
  },
  Gjakova: {
    city: "Gjakova",
    graduates: 8,
    openJobs: 2,
    topSkills: [
      { skill: "Construction", demand: 2, supply: 3 },
      { skill: "Electrical", demand: 2, supply: 1 },
      { skill: "Plumbing", demand: 1, supply: 2 },
      { skill: "Mechanics", demand: 2, supply: 2 },
    ],
  },
  Mitrovica: {
    city: "Mitrovica",
    graduates: 12,
    openJobs: 2,
    topSkills: [
      { skill: "Mining", demand: 2, supply: 3 },
      { skill: "Engineering", demand: 3, supply: 2 },
      { skill: "Manufacturing", demand: 2, supply: 4 },
      { skill: "IT Support", demand: 2, supply: 1 },
    ],
  },
  Ferizaj: {
    city: "Ferizaj",
    graduates: 9,
    openJobs: 3,
    topSkills: [
      { skill: "Agriculture", demand: 3, supply: 2 },
      { skill: "Food Processing", demand: 2, supply: 1 },
      { skill: "Logistics", demand: 2, supply: 2 },
      { skill: "Business Admin", demand: 2, supply: 1 },
    ],
  },
  Vushtrri: {
    city: "Vushtrri",
    graduates: 7,
    openJobs: 2,
    topSkills: [
      { skill: "Manufacturing", demand: 2, supply: 2 },
      { skill: "Logistics", demand: 2, supply: 1 },
      { skill: "IT Support", demand: 1, supply: 1 },
      { skill: "Sales", demand: 2, supply: 1 },
    ],
  },
  Kline: {
    city: "Kline",
    graduates: 6,
    openJobs: 1,
    topSkills: [
      { skill: "Agriculture", demand: 1, supply: 2 },
      { skill: "Tourism", demand: 1, supply: 1 },
      { skill: "Hospitality", demand: 2, supply: 2 },
      { skill: "English Teaching", demand: 1, supply: 1 },
    ],
  },
};

export default function LaborMarketPage() {
  const [selectedCity, setSelectedCity] = useState<string>("Pristina");
  const cityData = CITY_DATA[selectedCity] || CITY_DATA.Pristina;

  const fillRate = cityData.openJobs > 0 
    ? Math.round((cityData.graduates / cityData.openJobs) * 100)
    : 0;

  const riskLevel =
    fillRate > 15 ? "Critical" : fillRate > 8 ? "High" : fillRate > 4 ? "Moderate" : "Low";
  const riskColor =
    riskLevel === "Critical"
      ? "bg-red-100 text-red-700"
      : riskLevel === "High"
      ? "bg-orange-100 text-orange-700"
      : riskLevel === "Moderate"
      ? "bg-yellow-100 text-yellow-700"
      : "bg-green-100 text-green-700";

  return (
    <Layout userType="institution">
      <div className="space-y-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4 text-gray-900">
            Kosovo Labor Market - {selectedCity}
          </h1>
          <p className="text-gray-600 text-lg">
            Real-time supply-demand analysis for {selectedCity}
          </p>
        </div>

        {/* City Selector */}
        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-600">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Select a City to View Labor Market Data:
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {Object.keys(CITY_DATA).map((city) => (
              <button
                key={city}
                onClick={() => setSelectedCity(city)}
                className={`px-4 py-3 rounded-lg font-semibold transition ${
                  selectedCity === city
                    ? "bg-blue-600 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        {/* Key Stats */}
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-600">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="text-blue-600" size={24} />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Graduates</p>
                <p className="text-3xl font-bold text-gray-900">
                  {cityData.graduates}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-600">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Briefcase className="text-green-600" size={24} />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Open Jobs</p>
                <p className="text-3xl font-bold text-gray-900">
                  {cityData.openJobs}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-600">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="text-purple-600" size={24} />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Grad/Job Ratio</p>
                <p className="text-3xl font-bold text-gray-900">
                  {fillRate}:1
                </p>
              </div>
            </div>
          </div>

          <div className={`rounded-xl shadow-lg p-6 border-l-4 border-red-600 ${riskColor}`}>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                <AlertCircle className="text-red-600" size={24} />
              </div>
              <div>
                <p className="text-sm font-semibold">Retention Risk</p>
                <p className="text-2xl font-bold">{riskLevel}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Skill Demand vs Supply */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">
            Top Skills: Demand vs Supply
          </h2>
          <div className="space-y-6">
            {cityData.topSkills.map((skill, idx) => (
              <div key={idx}>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-gray-900">{skill.skill}</span>
                  <span className="text-gray-600">
                    Demand: {skill.demand} | Supply: {skill.supply}
                  </span>
                </div>
                <div className="flex gap-2 h-8">
                  <div
                    className="bg-red-500 rounded-lg flex items-center justify-center text-white font-bold"
                    style={{ width: `${(skill.demand / 10) * 100}%` }}
                  >
                    {skill.demand > 3 && skill.demand}
                  </div>
                  <div
                    className="bg-green-500 rounded-lg flex items-center justify-center text-white font-bold"
                    style={{ width: `${(skill.supply / 10) * 100}%` }}
                  >
                    {skill.supply > 3 && skill.supply}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span>Market Demand</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span>Graduate Supply</span>
            </div>
          </div>
        </div>

        {/* Insights */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-blue-50 rounded-xl p-6 border-l-4 border-blue-600">
            <h3 className="font-bold text-blue-900 mb-2">📊 Market Overview</h3>
            <p className="text-blue-800 text-sm">
              {selectedCity} has {cityData.graduates} graduates but only {cityData.openJobs} open positions.
              This creates a {fillRate}:1 graduate-to-job ratio.
            </p>
          </div>

          <div className="bg-orange-50 rounded-xl p-6 border-l-4 border-orange-600">
            <h3 className="font-bold text-orange-900 mb-2">⚡ Quick Action</h3>
            <p className="text-orange-800 text-sm">
              Use KosPath to match the available talent pool to local opportunities.
              Municipalities can reduce emigration by 50% with targeted matching.
            </p>
          </div>

          <div className="bg-green-50 rounded-xl p-6 border-l-4 border-green-600">
            <h3 className="font-bold text-green-900 mb-2">✅ Next Steps</h3>
            <p className="text-green-800 text-sm">
              Connect {selectedCity}'s educational institutions with local employers.
              Create a talent pipeline for sustainable growth.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
