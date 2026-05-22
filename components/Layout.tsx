import React, { useState } from "react";
import Link from "next/link";
import { User, BarChart3, MapPin } from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
  userType?: "student" | "institution";
  currentUser?: any;
}

const KOSOVO_CITIES = [
  "Pristina",
  "Prizren",
  "Peja",
  "Gjakova",
  "Mitrovica",
  "Ferizaj",
  "Vushtrri",
  "Kline"
];

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  userType = "student",
  currentUser 
}) => {
  const [selectedCity, setSelectedCity] = useState<string>("Pristina");

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      {/* Header */}
      <header className="bg-white shadow-md border-b-4 border-emerald-600">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">KP</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  KosPath
                </h1>
                <p className="text-xs text-gray-600 -mt-1">Career Path as a Life Event</p>
              </div>
            </Link>

            <nav className="flex items-center gap-6">
              {userType === "student" ? (
                <>
                  <Link 
                    href="/student/dashboard" 
                    className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 transition font-medium"
                  >
                    <User size={20} />
                    My Passport
                  </Link>
                  <Link 
                    href="/student/opportunities" 
                    className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition font-medium"
                  >
                    Find Jobs
                  </Link>
                </>
              ) : (
                <>
                  <Link 
                    href="/institution/dashboard" 
                    className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 transition font-medium"
                  >
                    <BarChart3 size={20} />
                    Analytics
                  </Link>
                  <Link 
                    href="/institution/labor-market" 
                    className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 transition font-medium"
                  >
                    <MapPin size={20} />
                    Labor Market
                  </Link>
                  <Link 
                    href="/employer/post-job" 
                    className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition font-medium"
                  >
                    Post Job
                  </Link>
                  <Link 
                    href="/schedule-demo" 
                    className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition font-medium"
                  >
                    Schedule a Demo
                  </Link>
                </>
              )}

              {/* City Selector */}
              <div className="flex items-center gap-2 ml-6 pl-6 border-l border-gray-300">
                <MapPin size={18} className="text-emerald-600" />
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg text-gray-700 hover:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600 font-medium"
                >
                  {KOSOVO_CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>
            </nav>
          </div>

          {/* Current User Info */}
          {currentUser && (
            <div className="mt-4 p-3 bg-emerald-50 rounded-lg border-l-4 border-emerald-600">
              <p className="text-sm text-gray-700">
                <span className="font-bold text-emerald-600">{currentUser.name}</span>
                {currentUser.city && <span> • {currentUser.city}</span>}
                {currentUser.institution && <span> • {currentUser.institution}</span>}
              </p>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-900 via-emerald-900 to-gray-900 text-gray-300 mt-16 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm font-semibold">
            KosPath • Career Path as a Life Event
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Integrated Education-to-Employment System • Hackathon Project • HackJunction 2026 • Prizren
          </p>
        </div>
      </footer>
    </div>
  );
};
