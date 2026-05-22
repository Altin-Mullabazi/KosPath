import React, { useState } from "react";
import Link from "next/link";
import { Layout } from "@/components/Layout";
import { mockStudents } from "@/lib/mockData";
import { ArrowRight, MapPin, Users, TrendingUp, Zap, Briefcase } from "lucide-react";

export default function Home() {
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="mb-16">
        <div className="bg-gradient-to-r from-emerald-700 via-teal-600 to-cyan-600 rounded-2xl shadow-2xl p-12 text-white">
          <h2 className="text-5xl font-bold mb-4">
            Career Path as a Life Event
          </h2>
          <p className="text-2xl font-semibold mb-3 opacity-95">
            KosPath: Integrated Education-to-Employment System
          </p>
          <p className="text-lg opacity-90 mb-8 max-w-3xl">
            Transforming Kosovo's future by connecting verified student talent with real employment opportunities. Real-time skill matching powered by transparent algorithms and trusted institutional data.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link href="#demo-section">
              <button className="px-8 py-3 bg-white text-emerald-700 rounded-lg font-bold hover:bg-gray-100 transition shadow-lg">
                Watch Demo
              </button>
            </Link>
            <Link href="/institution/labor-market">
              <button className="px-8 py-3 border-2 border-white text-white rounded-lg font-bold hover:bg-white hover:text-emerald-700 transition">
                Learn More
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section className="mb-16">
        <h3 className="text-3xl font-bold mb-8 text-gray-900">The Challenge: Kosovo's Talent Crisis</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-red-500 hover:shadow-xl transition">
            <Users size={32} className="text-red-600 mb-4" />
            <h4 className="text-xl font-bold mb-2">🚩 Brain Drain</h4>
            <p className="text-gray-700">
              Since visa liberalization, Kosovo loses 25%+ of its graduates annually. Young talent sees more opportunity abroad than at home.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-orange-500 hover:shadow-xl transition">
            <TrendingUp size={32} className="text-orange-600 mb-4" />
            <h4 className="text-xl font-bold mb-2">📊 Skills Mismatch</h4>
            <p className="text-gray-700">
              Education institutions, employers, and municipalities operate in silos. Nobody has a complete picture of available talent or market demands.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-yellow-500 hover:shadow-xl transition">
            <Zap size={32} className="text-yellow-600 mb-4" />
            <h4 className="text-xl font-bold mb-2">⚡ Lost Potential</h4>
            <p className="text-gray-700">
              Qualified graduates and employers can't find each other. Local jobs go unfilled while talented youth leave Kosovo seeking opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* The Solution */}
      <section className="mb-16" id="demo-section">
        <h3 className="text-3xl font-bold mb-8 text-gray-900">Our Solution: KosPath</h3>
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl shadow-xl p-8 border-l-4 border-emerald-600">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-3">1</div>
              <h4 className="text-lg font-bold mb-2 text-emerald-900">✓ Verified Profiles</h4>
              <p className="text-gray-700">
                Student talent directly linked to institution records. Verified skills from schools, universities. No CV inflation. Real credentials.
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent mb-3">2</div>
              <h4 className="text-lg font-bold mb-2 text-emerald-900">⚡ Smart Matching</h4>
              <p className="text-gray-700">
                Transparent algorithm connects verified student skills to real local jobs, internships, and opportunities. One click to apply.
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-3">3</div>
              <h4 className="text-lg font-bold mb-2 text-emerald-900">📊 Municipal Analytics</h4>
              <p className="text-gray-700">
                Municipalities see real-time talent supply vs. market demand. Data-driven policy making to keep Kosovo's graduates at home.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Try the Demo */}
      <section className="mb-16">
        <h3 className="text-3xl font-bold mb-8 text-gray-900">Try the Live Demo</h3>
        <p className="text-gray-700 mb-6">
          Select a student to see their KosPath profile and job recommendations:
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {mockStudents.map((student) => (
            <button
              key={student.id}
              onClick={() => setSelectedStudent(student.id)}
              className={`p-6 rounded-xl shadow-lg transition-all text-left border-2 ${
                selectedStudent === student.id
                  ? "bg-emerald-50 border-emerald-600 shadow-xl"
                  : "bg-white border-gray-200 hover:border-emerald-400"
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="text-lg font-bold text-gray-900">{student.name}</h4>
                  <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                    <MapPin size={14} />
                    {student.city}
                  </p>
                </div>
              </div>
              <div className="space-y-2 text-sm text-gray-700">
                <p>
                  <span className="font-semibold">Major:</span> {student.major}
                </p>
                <p>
                  <span className="font-semibold">Year:</span> {student.graduationYear}
                </p>
                <p>
                  <span className="font-semibold">Skills:</span> {student.verifiedBadges.length} verified
                </p>
              </div>
            </button>
          ))}
        </div>

        {selectedStudent && (
          <div className="flex gap-4 flex-wrap">
            <Link
              href={`/student/dashboard?student=${selectedStudent}`}
              className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg font-bold hover:shadow-lg transition"
            >
              View KosPath Profile <ArrowRight size={20} />
            </Link>
            <Link
              href={`/student/opportunities?student=${selectedStudent}`}
              className="flex items-center gap-2 px-8 py-4 bg-white text-emerald-600 border-2 border-emerald-600 rounded-lg font-bold hover:bg-emerald-50 transition"
            >
              See Job Matches <ArrowRight size={20} />
            </Link>
          </div>
        )}
      </section>

      {/* Demo Videos / Features */}
      <section className="mb-16" id="demo-section">
        <h3 className="text-3xl font-bold mb-8 text-gray-900">How KosPath Works</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-8 border-t-4 border-emerald-600 hover:shadow-xl transition">
            <div className="text-3xl mb-4">🎓</div>
            <h4 className="text-xl font-bold mb-3 text-emerald-900">For Students</h4>
            <p className="text-gray-700 mb-4">See your verified skills from your institution. Match with real job opportunities in your city. One-click apply to positions that value you.</p>
            <Link href="/student/dashboard?student=student-001" className="text-emerald-600 font-bold hover:text-emerald-700">View Student Profile →</Link>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-8 border-t-4 border-teal-600 hover:shadow-xl transition">
            <div className="text-3xl mb-4">🏢</div>
            <h4 className="text-xl font-bold mb-3 text-teal-900">For Employers</h4>
            <p className="text-gray-700 mb-4">Access verified talent pools with transparent skills. Find qualified candidates matched to your job requirements. Reduce hiring time and improve fit.</p>
            <Link href="/institution/labor-market" className="text-teal-600 font-bold hover:text-teal-700">View Labor Market →</Link>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-8 border-t-4 border-cyan-600 hover:shadow-xl transition">
            <div className="text-3xl mb-4">📊</div>
            <h4 className="text-xl font-bold mb-3 text-cyan-900">For Municipalities</h4>
            <p className="text-gray-700 mb-4">Real-time labor market analytics. Understand your talent supply and demand gaps. Make data-driven policies to keep talent at home.</p>
            <Link href="/institution/dashboard" className="text-cyan-600 font-bold hover:text-cyan-700">View Analytics →</Link>
          </div>
        </div>
      </section>

      {/* Municipality View */}
      <section className="mb-16">
        <h3 className="text-3xl font-bold mb-8 text-gray-900">For Employers & Companies</h3>
        <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl shadow-xl p-8 border-l-4 border-teal-600">
          <p className="text-gray-700 mb-6 text-lg">
            Post job openings and connect directly with verified talent. Select the skill badges you need, and reach graduates who match your requirements:
          </p>
          <Link
            href="/employer/post-job"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-bold hover:shadow-lg transition"
          >
            Post a Job Now <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      <section className="mb-16">
        <h3 className="text-3xl font-bold mb-8 text-gray-900">For Institutions & Municipalities</h3>
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl shadow-xl p-8 border-l-4 border-emerald-600">
          <p className="text-gray-700 mb-6 text-lg">
            Municipalities and employment agencies access real-time labor market data, skill supply vs demand analytics, and tools to match graduates with opportunities:
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link
              href="/institution/dashboard"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg font-bold hover:shadow-lg transition"
            >
              View Analytics <ArrowRight size={20} />
            </Link>
            <Link
              href="/institution/labor-market"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white border-2 border-emerald-600 text-emerald-600 rounded-lg font-bold hover:bg-emerald-50 transition"
            >
              Labor Market Data <ArrowRight size={20} />
            </Link>
            <Link
              href="/schedule-demo"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white border-2 border-teal-600 text-teal-600 rounded-lg font-bold hover:bg-teal-50 transition"
            >
              Schedule Demo <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="mb-16 bg-gradient-to-r from-emerald-900 to-teal-900 rounded-xl p-12 text-white">
        <h3 className="text-3xl font-bold mb-8 text-center">Impact: Keeping Kosovo's Talent at Home</h3>
        <div className="grid md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-4xl font-bold mb-2">25%+</div>
            <p className="text-emerald-100">Graduates leaving Kosovo annually</p>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">50%+</div>
            <p className="text-emerald-100">Retention possible with KosPath</p>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">8</div>
            <p className="text-emerald-100">Municipalities launching pilots</p>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">1</div>
            <p className="text-emerald-100">Platform. One source of truth.</p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="text-center py-16 border-t border-gray-300">
        <h3 className="text-3xl font-bold mb-4 text-gray-900">
          Start Your Career Path Today
        </h3>
        <p className="text-gray-700 max-w-3xl mx-auto mb-8 text-lg">
          KosPath transforms Kosovo's education-to-employment system. Verified skills. Real opportunities. Data-driven matching. One integrated platform connecting students, employers, and municipalities to build Kosovo's economic future.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/student/dashboard?student=student-001">
            <button className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg font-bold hover:shadow-lg transition">
              I'm a Student
            </button>
          </Link>
          <Link href="/institution/dashboard">
            <button className="px-8 py-3 bg-white border-2 border-emerald-600 text-emerald-600 rounded-lg font-bold hover:bg-emerald-50 transition">
              I'm an Institution
            </button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
