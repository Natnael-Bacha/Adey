"use client";

import Link from "next/link";
import { useState } from "react";

export default function PreFlightInfo() {
  const [activeTab, setActiveTab] = useState("checkin");

  const tabs = [
    { id: "checkin", label: "Check-in Times" },
    { id: "online", label: "Online Check-in" },
    { id: "counter", label: "Counter Check-in" },
    { id: "kiosk", label: "Kiosk Check-in" },
    { id: "baggage", label: "Baggage Info" },
    { id: "locations", label: "Kiosk Locations" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-green-100">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-lg">✈</span>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-green-800">
                  Pre-flight Info
                </h1>
                <p className="text-xs text-green-500">
                  Everything you need before takeoff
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
        <div className="bg-green-50 rounded-2xl p-8 mb-8 border border-green-100">
          <h2 className="text-2xl md:text-3xl font-bold text-green-800 mb-4">
            Prepare for Your Journey
          </h2>
          <p className="text-green-700 leading-relaxed">
            Ethiopian Airlines check-in counters open 3 hours before departure
            and close 1 hour prior to flight time. Passengers must arrive with
            confirmed bookings, necessary travel documents, and ensure their
            luggage is within the allowed weight limits.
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
          {activeTab === "checkin" && (
            <div>
              <h3 className="text-xl font-semibold text-green-800 mb-6">
                Check-in & Reporting Times
              </h3>

              <div className="space-y-6">
                <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded">
                  <p className="text-red-800 font-medium text-sm">
                    Important Exceptions:
                  </p>
                  <ul className="mt-2 space-y-1 text-red-700 text-sm">
                    <li>
                      • London Heathrow (LHR) & Manchester (MAN): Counters close{" "}
                      <span className="font-medium">75 minutes</span> before
                      departure
                    </li>
                    <li>
                      • Paris Charles de Gaulle (CDG): Counters close{" "}
                      <span className="font-medium">90 minutes</span> before
                      departure
                    </li>
                    <li>
                      • CDG counters open{" "}
                      <span className="font-medium">4 hours</span> before
                      departure
                    </li>
                  </ul>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="border border-green-100 rounded-lg p-5">
                    <h4 className="text-lg font-semibold text-green-800 mb-4">
                      International Flights
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center pb-2 border-b border-green-100">
                        <span className="text-green-600">Standard:</span>
                        <span className="font-medium text-green-800">
                          2 hours before departure
                        </span>
                      </div>
                      <div className="flex justify-between items-center pb-2 border-b border-green-100">
                        <span className="text-green-600">
                          Addis Ababa (ADD):
                        </span>
                        <span className="font-medium text-green-800">
                          3 hours before departure
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-green-600">
                          Flights to/from USA:
                        </span>
                        <span className="font-medium text-green-800">
                          4 hours before departure
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="border border-green-100 rounded-lg p-5">
                    <h4 className="text-lg font-semibold text-green-800 mb-4">
                      Domestic Flights
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center pb-2 border-b border-green-100">
                        <span className="text-green-600">Arrival Time:</span>
                        <span className="font-medium text-green-800">
                          1 hour before departure
                        </span>
                      </div>
                      <div className="flex justify-between items-center pb-2 border-b border-green-100">
                        <span className="text-green-600">Web Check-in:</span>
                        <span className="font-medium text-green-800">
                          At gate 30 mins before
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-green-600">
                          Baggage Drop-off:
                        </span>
                        <span className="font-medium text-green-800">
                          45 mins before departure
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <p className="text-green-700 text-sm">
                    <span className="font-medium">Additional Notes:</span> Night
                    flights from Addis Ababa to USA, Canada, and Europe begin
                    check-in at 13:00 local time. Web-checked-in passengers
                    without baggage can go straight to the gate 30 minutes
                    before departure.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "online" && (
            <div>
              <h3 className="text-xl font-semibold text-green-800 mb-6">
                Online Check-In
              </h3>

              <div className="space-y-6">
                <div className="bg-green-50 rounded-lg p-5">
                  <p className="text-green-800">
                    Web check-in lets you confirm your flight, select your seat,
                    and get your digital boarding pass from home or on the go.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="border border-green-100 rounded-lg p-5">
                    <h4 className="font-semibold text-green-800 mb-3">
                      Eligibility
                    </h4>
                    <ul className="space-y-2 text-green-600 text-sm">
                      <li>• Available for international & domestic flights</li>
                      <li>• Opens 48 hours before departure</li>
                      <li>• Closes 2 hours prior to departure</li>
                      <li>• Flight must be operated by Ethiopian Airlines</li>
                    </ul>
                  </div>

                  <div className="border border-green-100 rounded-lg p-5">
                    <h4 className="font-semibold text-green-800 mb-3">
                      Important
                    </h4>
                    <ul className="space-y-2 text-green-600 text-sm">
                      <li>• Not available for special service passengers</li>
                      <li>• With baggage: Check-in 45-60 mins before</li>
                      <li>
                        • No-show rules apply if not at gate 30 mins before
                      </li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-green-800 mb-4">
                    Steps for Web Check-In
                  </h4>
                  <div className="space-y-3">
                    {[
                      "Go to Ethiopian Airlines website and click web check-in",
                      "Enter your name and reservation code",
                      "Confirm you're not carrying hazardous materials",
                      "Provide passport and visa information",
                      "Select your preferred seat",
                      "Download or print your boarding pass",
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
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <p className="text-green-700 text-sm">
                    <span className="font-medium">Note:</span> If you have no
                    baggage, head directly to the boarding gate 30 minutes
                    before departure.
                  </p>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <p className="text-green-700 text-sm">
                    <span className="font-medium">Troubleshooting:</span> Online
                    check-in is not available for flights from Bamako, Moscow,
                    or Ndjamena. If unable to complete, arrive at the airport 2
                    hours before departure.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "counter" && (
            <div>
              <h3 className="text-xl font-semibold text-green-800 mb-6">
                Counter Check-In
              </h3>

              <div className="space-y-6">
                <p className="text-green-700 leading-relaxed">
                  Our staff at check-in counters worldwide are ready to assist
                  you. They will ensure your baggage is checked through to your
                  final destination and provide your boarding pass.
                </p>

                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="font-semibold text-green-800 mb-3">
                    Priority Services
                  </h4>
                  <p className="text-green-600 text-sm">
                    Cloud Nine passengers and frequent fliers with Platinum/Gold
                    ShebaMiles and Star Alliance membership can check in at
                    dedicated counters and enjoy access to the exclusive Cloud
                    Nine Lounge.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "kiosk" && (
            <div>
              <h3 className="text-xl font-semibold text-green-800 mb-6">
                Kiosk Check-In
              </h3>

              <p className="text-green-700 mb-6">
                Follow these steps to complete your check-in at a self-service
                kiosk:
              </p>

              <div className="space-y-4">
                {[
                  "Locate the kiosk and select Ethiopian Airlines",
                  "Find your booking using destination, flight number, or reservation code",
                  "Confirm you are not carrying hazardous materials",
                  "Enter personal details and select your seat",
                  "Print your boarding pass",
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
            </div>
          )}

          {activeTab === "baggage" && (
            <div>
              <h3 className="text-xl font-semibold text-green-800 mb-6">
                Baggage Information
              </h3>

              <div className="space-y-6">
                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="font-semibold text-green-800 mb-3">
                    Checked Baggage
                  </h4>
                  <p className="text-green-600 text-sm">
                    Free allowance varies by class of travel and destination.
                    Check specific limits for your journey.
                  </p>
                </div>

                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="font-semibold text-green-800 mb-3">
                    Excess Baggage
                  </h4>
                  <p className="text-green-600 text-sm">
                    Additional baggage can be carried by paying applicable
                    charges.
                  </p>
                </div>

                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="font-semibold text-green-800 mb-3">
                    Cabin / Hand Baggage
                  </h4>
                  <p className="text-green-600 text-sm">
                    Business Class passengers: 2 pieces, 7 kgs each, dimensions
                    20x40x55cm (8x16x22 inches).
                  </p>
                  <p className="text-green-500 text-xs mt-2">
                    For detailed information, contact your nearest Ethiopian
                    Airlines office.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Kiosk Locations Tab */}
          {activeTab === "locations" && (
            <div>
              <h3 className="text-xl font-semibold text-green-800 mb-6">
                Self-Service Locations
              </h3>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="font-semibold text-green-800 mb-4">
                    Check-In Kiosks
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      "KUL (Kuala Lumpur)",
                      "NRT (Tokyo)",
                      "GRU (São Paulo)",
                      "LHR (Heathrow)",
                      "MAN (Manchester)",
                      "GVA (Geneva)",
                      "ORD (Chicago)",
                      "EZE (Ezeiza)",
                      "MAD (Madrid)",
                      "YYZ (Toronto)",
                      "FRA (Frankfurt)",
                      "ADD (Addis Ababa)",
                    ].map((location) => (
                      <div
                        key={location}
                        className="text-green-600 text-sm py-1"
                      >
                        {location}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="font-semibold text-green-800 mb-4">
                    Baggage Drop-Off
                  </h4>
                  <div className="space-y-2">
                    {[
                      "NRT (Narita)",
                      "LHR (Heathrow)",
                      "EZE (Ezeiza Airport)",
                      "MAD (Madrid)",
                      "ADD (Addis Ababa)",
                    ].map((location) => (
                      <div
                        key={location}
                        className="text-green-600 text-sm py-1"
                      >
                        {location}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-green-50 rounded-lg p-4">
                <p className="text-green-700 text-sm">
                  <span className="font-medium">Note:</span> Passengers who have
                  completed online check-in without checked baggage can go
                  directly to the gate 30 minutes before departure at Paris
                  Charles de Gaulle (CDG).
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Simple Tips */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border border-green-100 rounded-lg p-4">
            <h4 className="font-semibold text-green-800 mb-1">Arrive Early</h4>
            <p className="text-green-600 text-sm">
              International flights require extra time for security and
              immigration.
            </p>
          </div>

          <div className="border border-green-100 rounded-lg p-4">
            <h4 className="font-semibold text-green-800 mb-1">
              Documents Ready
            </h4>
            <p className="text-green-600 text-sm">
              Have your passport, visa, and booking confirmation accessible.
            </p>
          </div>

          <div className="border border-green-100 rounded-lg p-4">
            <h4 className="font-semibold text-green-800 mb-1">
              Online Check-in
            </h4>
            <p className="text-green-600 text-sm">
              Save time by checking in online 48-24 hours before your flight.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-green-50 text-green-600 mt-12 py-8 border-t border-green-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm">Ethiopian Airlines • Pre-flight Information</p>
          <p className="text-xs mt-2 text-green-500">
            Kuriftu Resorts • Adey AI Concierge
          </p>
        </div>
      </footer>
    </div>
  );
}
