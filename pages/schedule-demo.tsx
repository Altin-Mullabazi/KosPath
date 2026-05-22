import React, { useState } from "react";
import { Layout } from "@/components/Layout";
import { Calendar, Clock, User, Mail, Phone, Building2, CheckCircle } from "lucide-react";

export default function ScheduleDemoPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    role: "",
    city: "",
    preferredDate: "",
    preferredTime: "",
    notes: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    console.log("Demo scheduled:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        organization: "",
        role: "",
        city: "",
        preferredDate: "",
        preferredTime: "",
        notes: "",
      });
    }, 3000);
  };

  if (submitted) {
    return (
      <Layout userType="institution">
        <div className="max-w-2xl mx-auto">
          <div className="bg-green-50 rounded-xl shadow-lg p-12 text-center border-l-4 border-green-600">
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-green-900 mb-2">
              Demo Scheduled Successfully!
            </h2>
            <p className="text-green-800 mb-4">
              Thank you, {formData.name}! Your demo has been scheduled.
            </p>
            <p className="text-green-700 mb-6">
              We'll send a confirmation email to <span className="font-bold">{formData.email}</span>
            </p>
            <div className="bg-white rounded-lg p-6 text-left mb-6 border-2 border-green-200">
              <h3 className="font-bold text-green-900 mb-3">Demo Details:</h3>
              <ul className="space-y-2 text-green-800">
                <li>
                  <span className="font-semibold">Organization:</span> {formData.organization}
                </li>
                <li>
                  <span className="font-semibold">Preferred Date:</span> {formData.preferredDate}
                </li>
                <li>
                  <span className="font-semibold">Preferred Time:</span> {formData.preferredTime}
                </li>
                <li>
                  <span className="font-semibold">Location:</span> {formData.city}
                </li>
              </ul>
            </div>
            <p className="text-green-700 text-sm">
              Our team will contact you within 24 hours to confirm the demo time.
            </p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout userType="institution">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4 text-gray-900">
            Schedule a KosPath Demo
          </h1>
          <p className="text-gray-600 text-lg">
            See how KosPath can help your municipality or employment agency match
            talent to opportunities and prevent brain drain.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-blue-600">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Contact Information */}
            <div>
              <h3 className="text-lg font-bold mb-4 text-gray-900">
                Contact Information
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <User size={18} className="inline mr-2" />
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <Mail size={18} className="inline mr-2" />
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <Phone size={18} className="inline mr-2" />
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    placeholder="+383 (0) 123 456"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <Building2 size={18} className="inline mr-2" />
                    Role *
                  </label>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="">Select your role</option>
                    <option value="Mayor">Mayor / Municipal Leader</option>
                    <option value="Employment">Employment Agency Director</option>
                    <option value="Education">Education Ministry</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Organization & Location */}
            <div>
              <h3 className="text-lg font-bold mb-4 text-gray-900">
                Organization Details
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <Building2 size={18} className="inline mr-2" />
                    Organization Name *
                  </label>
                  <input
                    type="text"
                    name="organization"
                    value={formData.organization}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    placeholder="Municipality of Pristina"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    City Location *
                  </label>
                  <select
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="">Select a city</option>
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
              </div>
            </div>

            {/* Demo Scheduling */}
            <div>
              <h3 className="text-lg font-bold mb-4 text-gray-900">
                Preferred Demo Time
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <Calendar size={18} className="inline mr-2" />
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <Clock size={18} className="inline mr-2" />
                    Preferred Time *
                  </label>
                  <select
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="">Select a time</option>
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="02:00 PM">02:00 PM</option>
                    <option value="03:00 PM">03:00 PM</option>
                    <option value="04:00 PM">04:00 PM</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Additional Notes */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Additional Notes (Optional)
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="Tell us about your specific needs or questions..."
                rows={4}
              ></textarea>
            </div>

            {/* Submit Button */}
            <div className="flex gap-4">
              <button
                type="submit"
                className="flex-1 px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition"
              >
                Schedule Demo
              </button>
              <button
                type="reset"
                className="px-6 py-3 bg-gray-200 text-gray-700 font-bold rounded-lg hover:bg-gray-300 transition"
              >
                Clear
              </button>
            </div>
          </form>

          {/* Info Box */}
          <div className="mt-8 bg-blue-50 rounded-lg p-6 border-l-4 border-blue-600">
            <h4 className="font-bold text-blue-900 mb-2">What to Expect</h4>
            <ul className="text-blue-800 text-sm space-y-2">
              <li>✓ 30-minute personalized demo tailored to your municipality</li>
              <li>✓ Live walkthrough of all KosPath features</li>
              <li>✓ Q&A session with our team</li>
              <li>✓ Discussion of implementation timeline and support</li>
            </ul>
          </div>
        </div>
      </div>
    </Layout>
  );
}
