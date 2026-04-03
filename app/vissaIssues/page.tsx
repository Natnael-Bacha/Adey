"use client";

import Link from "next/link";
import { useState } from "react";

export default function VisaIssues() {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "methods", label: "Methods" },
    { id: "process", label: "e-Visa Process" },
    { id: "requirements", label: "Requirements" },
    { id: "mistakes", label: "Common Mistakes" },
    { id: "links", label: "Official Links" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-green-100">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-lg">V</span>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-green-800">
                  Visa Issues
                </h1>
                <p className="text-xs text-green-500">
                  Your guide to Ethiopian tourist visa
                </p>
              </div>
            </div>
            <Link
              href="/"
              className="text-green-600 hover:text-green-700 transition-colors text-sm font-medium"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8 md:py-12">
        {/* Hero Section */}
        <div className="bg-green-50 rounded-2xl p-8 mb-8 border border-green-100">
          <h2 className="text-2xl md:text-3xl font-bold text-green-800 mb-4">
            Ethiopian Tourist Visa Guide
          </h2>
          <p className="text-green-700 leading-relaxed">
            Obtaining a tourist visa for Ethiopia is a streamlined process,
            primarily handled through the official e-Visa portal. Whether you're
            planning a short visit or an extended stay, this guide will help you
            navigate the visa application process with confidence and avoid
            common pitfalls.
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-8 border-b border-green-100">
          <div className="flex flex-wrap gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-3 text-sm font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? "text-green-700 border-b-2 border-green-600"
                    : "text-green-500 hover:text-green-600"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="border border-green-100 rounded-xl p-6 md:p-8 bg-white">
          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div>
              <h3 className="text-xl font-semibold text-green-800 mb-6">
                Visa Overview
              </h3>

              <div className="space-y-6">
                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-4">
                    Tourist Visa Options
                  </h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="border border-green-100 rounded-lg p-4">
                      <h5 className="font-semibold text-green-800 mb-2">
                        e-Visa
                      </h5>
                      <p className="text-sm text-green-600">
                        Most efficient method, processed entirely online
                      </p>
                    </div>
                    <div className="border border-green-100 rounded-lg p-4">
                      <h5 className="font-semibold text-green-800 mb-2">
                        Visa on Arrival
                      </h5>
                      <p className="text-sm text-green-600">
                        Available at Addis Ababa Bole International Airport
                      </p>
                    </div>
                    <div className="border border-green-100 rounded-lg p-4">
                      <h5 className="font-semibold text-green-800 mb-2">
                        Embassy Visa
                      </h5>
                      <p className="text-sm text-green-600">
                        Traditional sticker visa at Ethiopian diplomatic
                        missions
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-5">
                  <h4 className="font-semibold text-green-800 mb-2">
                    Important Note
                  </h4>
                  <p className="text-green-700 text-sm">
                    AU (African Union) member state citizens are specifically
                    eligible for Visa on Arrival with no preconditions.
                  </p>
                </div>

                <div className="bg-green-50 rounded-lg p-5">
                  <h4 className="font-semibold text-green-800 mb-2">Pro Tip</h4>
                  <p className="text-green-700 text-sm">
                    Always print a physical copy of your e-Visa. While digital
                    versions are sometimes accepted, immigration officers and
                    airline check-in agents frequently request the paper
                    document for their records.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Methods Tab */}
          {activeTab === "methods" && (
            <div>
              <h3 className="text-xl font-semibold text-green-800 mb-6">
                Methods to Get a Tourist Visa
              </h3>

              <div className="space-y-5">
                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    e-Visa (Recommended)
                  </h4>
                  <p className="text-green-700 leading-relaxed">
                    The most efficient method. Available to citizens of almost
                    all countries and processed entirely online. You receive a
                    PDF via email to print and present at the airport.
                  </p>
                </div>

                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Visa on Arrival (VoA)
                  </h4>
                  <p className="text-green-700 leading-relaxed">
                    Available only at Addis Ababa Bole International Airport.
                    While many nationalities are eligible, it is generally safer
                    to have an e-Visa to avoid long queues or potential boarding
                    issues with airlines.
                  </p>
                  <p className="text-green-600 text-sm mt-2">
                    Note: AU (African Union) member state citizens are
                    specifically eligible for VoA with no preconditions.
                  </p>
                </div>

                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Ethiopian Embassy / Consulate
                  </h4>
                  <p className="text-green-700 leading-relaxed">
                    You can apply for a traditional "sticker" visa at the
                    nearest Ethiopian diplomatic mission. This is often used by
                    those who prefer a physical visa in their passport or for
                    those whose nationalities may face technical issues with the
                    online system.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* e-Visa Process Tab */}
          {activeTab === "process" && (
            <div>
              <h3 className="text-xl font-semibold text-green-800 mb-6">
                How to Apply (e-Visa Process)
              </h3>

              <div className="space-y-4">
                {[
                  "Visit the official site: evisa.gov.et",
                  "Select 'Tourist Visa' (Single Entry, 30 or 90 days)",
                  "Enter personal information, passport data, arrival details",
                  "Upload digital passport photo and scanned passport bio page",
                  "Pay fee using Visa or Mastercard ($82 for 30 days, $202 for 90 days)",
                  "Download and print the approval PDF (1-3 business days)",
                ].map((step, index) => (
                  <div
                    key={index}
                    className="flex gap-3 p-3 border-b border-green-50"
                  >
                    <span className="text-green-600 font-medium w-6">
                      {index + 1}.
                    </span>
                    <span className="text-green-700 text-sm">{step}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 bg-green-50 rounded-lg p-4">
                <p className="text-green-700 text-sm">
                  <span className="font-medium">Processing Time:</span> Usually
                  within 1–3 business days. Apply at least 2 weeks before your
                  travel date.
                </p>
              </div>
            </div>
          )}

          {/* Requirements Tab */}
          {activeTab === "requirements" && (
            <div>
              <h3 className="text-xl font-semibold text-green-800 mb-6">
                Key Requirements
              </h3>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Passport Requirements
                  </h4>
                  <ul className="space-y-2 text-green-700 text-sm">
                    <li>• Valid for at least 6 months from entry date</li>
                    <li>• At least two blank pages for stamps</li>
                  </ul>
                </div>

                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Photo Requirements
                  </h4>
                  <ul className="space-y-2 text-green-700 text-sm">
                    <li>• Recent passport-sized photo</li>
                    <li>• Color photo with white background</li>
                  </ul>
                </div>

                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Accommodation
                  </h4>
                  <p className="text-green-700 text-sm">
                    Provide the name and address of your hotel or host in
                    Ethiopia.
                  </p>
                </div>

                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Payment
                  </h4>
                  <p className="text-green-700 text-sm">
                    Visa or Mastercard accepted. Fees: $82 for 30 days, $202 for
                    90 days.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Common Mistakes Tab */}
          {activeTab === "mistakes" && (
            <div>
              <h3 className="text-xl font-semibold text-green-800 mb-6">
                Common Mistakes to Avoid
              </h3>

              <div className="space-y-4">
                {[
                  {
                    title: "Using Scammer Websites",
                    desc: "There are many 'look-alike' sites that charge extra fees. Always ensure you are on the .gov.et domain.",
                  },
                  {
                    title: "Typos in Passport Info",
                    desc: "Even a minor misspelling of your name or an incorrect passport number can lead to being denied entry at the airport.",
                  },
                  {
                    title: "Single-Entry vs. Re-entry",
                    desc: "Most tourist visas are Single Entry. If you leave Ethiopia to visit a neighboring country and want to return, you will need a new visa.",
                  },
                  {
                    title: "Schengen Transit Errors",
                    desc: "If flying through certain European hubs, some nationalities require a multiple-entry Schengen visa even for transit.",
                  },
                  {
                    title: "Incorrect Photo Format",
                    desc: "Uploading blurry, dark, or non-white background photos often causes application delays or rejections.",
                  },
                ].map((mistake, i) => (
                  <div
                    key={i}
                    className="bg-red-50 border-l-4 border-red-400 p-4 rounded"
                  >
                    <h4 className="font-semibold text-red-800 mb-1">
                      {mistake.title}
                    </h4>
                    <p className="text-red-700 text-sm">{mistake.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Official Links Tab */}
          {activeTab === "links" && (
            <div>
              <h3 className="text-xl font-semibold text-green-800 mb-6">
                Official Links & Resources
              </h3>

              <div className="space-y-3">
                <a
                  href="https://www.evisa.gov.et"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block border border-green-100 rounded-lg p-4 hover:border-green-300 transition-colors"
                >
                  <h4 className="font-semibold text-green-800 mb-1">
                    Official e-Visa Portal
                  </h4>
                  <p className="text-sm text-green-600">evisa.gov.et</p>
                </a>

                <a
                  href="https://www.evisa.gov.et/status"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block border border-green-100 rounded-lg p-4 hover:border-green-300 transition-colors"
                >
                  <h4 className="font-semibold text-green-800 mb-1">
                    Visa Status Check
                  </h4>
                  <p className="text-sm text-green-600">
                    Track your application status
                  </p>
                </a>

                <a
                  href="https://www.ethiopianairlines.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block border border-green-100 rounded-lg p-4 hover:border-green-300 transition-colors"
                >
                  <h4 className="font-semibold text-green-800 mb-1">
                    Ethiopian Airlines Travel Tips
                  </h4>
                  <p className="text-sm text-green-600">
                    Travel Information Page
                  </p>
                </a>
              </div>

              <div className="mt-6 bg-green-50 rounded-lg p-4">
                <h4 className="font-semibold text-green-800 mb-1">Pro Tip</h4>
                <p className="text-green-700 text-sm">
                  Always print a physical copy of your e-Visa. While digital
                  versions are sometimes accepted, immigration officers and
                  airline check-in agents frequently request the paper document
                  for their records.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Quick Tips */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border border-green-100 rounded-lg p-4">
            <h4 className="font-semibold text-green-800 mb-1">Apply Early</h4>
            <p className="text-green-600 text-sm">
              Apply at least 2 weeks before your travel date to allow for
              processing time.
            </p>
          </div>
          <div className="border border-green-100 rounded-lg p-4">
            <h4 className="font-semibold text-green-800 mb-1">
              Print Everything
            </h4>
            <p className="text-green-600 text-sm">
              Keep physical copies of your e-Visa, passport, and other important
              documents.
            </p>
          </div>
          <div className="border border-green-100 rounded-lg p-4">
            <h4 className="font-semibold text-green-800 mb-1">
              Double-Check Details
            </h4>
            <p className="text-green-600 text-sm">
              Verify all information matches your passport exactly before
              submitting.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-green-50 text-green-600 mt-12 py-8 border-t border-green-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm">Ethiopian Immigration • Visa Information</p>
          <p className="text-xs mt-2 text-green-500">
            Kuriftu Resorts • Adey AI Concierge
          </p>
        </div>
      </footer>
    </div>
  );
}
