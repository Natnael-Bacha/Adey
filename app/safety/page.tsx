"use client";

import Link from "next/link";
import { useState } from "react";

export default function Safety() {
  const [activeTab, setActiveTab] = useState("awareness");

  const tabs = [
    { id: "awareness", label: "Situational Awareness" },
    { id: "valuables", label: "Managing Valuables" },
    { id: "transportation", label: "Safe Transportation" },
    { id: "health", label: "Health Precautions" },
    { id: "emergency", label: "Emergency Numbers" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-green-100">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-lg font-bold">S</span>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-green-800">
                  Safety & Emergencies
                </h1>
                <p className="text-xs text-green-500">
                  Stay safe during your Ethiopian journey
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
            Stay Safe in Ethiopia
          </h2>
          <p className="text-green-700 leading-relaxed">
            Ethiopia is a welcoming country with warm hospitality, but like any
            travel destination, it's important to stay aware of your
            surroundings and take basic safety precautions. This guide will help
            you navigate common situations and ensure a safe, enjoyable
            experience.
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
          {activeTab === "awareness" && (
            <div>
              <h3 className="text-xl font-semibold text-green-800 mb-6">
                Situational Awareness
              </h3>

              <div className="space-y-6">
                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Watch for Distractions
                  </h4>
                  <p className="text-green-700 leading-relaxed">
                    Petty thieves often operate in pairs or groups using
                    distraction techniques. Be wary if someone suddenly bumps
                    into you, aggressively tries to sell you something, or grabs
                    your arm—this is often a decoy for a pickpocket.
                  </p>
                </div>

                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Nighttime Rules
                  </h4>
                  <p className="text-green-700 leading-relaxed">
                    Do not walk alone after dark. Even if your destination is
                    just a few blocks away, it is much safer to take a
                    registered ride.
                  </p>
                </div>

                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Avoid Protests
                  </h4>
                  <p className="text-green-700 leading-relaxed">
                    Steer clear of any political demonstrations or large,
                    unexpected gatherings. While usually peaceful, they can
                    escalate or draw heavy police presence without warning.
                  </p>
                </div>

                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Crowd Vigilance
                  </h4>
                  <p className="text-green-700 leading-relaxed">
                    Be especially alert in notoriously crowded areas like
                    Merkato (the massive open-air market), around Meskel Square
                    during festivals.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "valuables" && (
            <div>
              <h3 className="text-xl font-semibold text-green-800 mb-6">
                Managing Your Valuables
              </h3>

              <div className="space-y-6">
                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Hide Your Phone and Cash
                  </h4>
                  <p className="text-green-700 leading-relaxed">
                    Pickpocketing is the most common crime against tourists.
                    Keep your phone out of your hand and avoid putting wallets
                    in your back pockets. A cross-body bag or a hidden money
                    belt is your best bet.
                  </p>
                </div>

                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Leave the Passport Behind
                  </h4>
                  <p className="text-green-700 leading-relaxed">
                    Carry a printed photocopy of your passport and your
                    Ethiopian visa with you for identification. Leave the
                    physical passport, extra cash, and backup credit cards
                    locked in your hotel safe.
                  </p>
                </div>

                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Minimize Flashiness
                  </h4>
                  <p className="text-green-700 leading-relaxed">
                    Avoid wearing expensive jewelry, watches, or flashing large
                    wads of Birr (the local currency) when paying for things on
                    the street.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Safe Transportation Tab */}
          {activeTab === "transportation" && (
            <div>
              <h3 className="text-xl font-semibold text-green-800 mb-6">
                Safe Transportation
              </h3>

              <div className="space-y-6">
                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Use Ride-Hailing Apps
                  </h4>
                  <p className="text-green-700 leading-relaxed">
                    Avoid hailing random blue-and-white street taxis, which will
                    often drastically overcharge tourists. Instead, download
                    local ride-hailing apps like Ride or Feres. They track your
                    route, provide the driver's license plate, and show the
                    price upfront.
                  </p>
                </div>

                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Lock Your Doors
                  </h4>
                  <p className="text-green-700 leading-relaxed">
                    If you are in a car, keep your doors locked and your windows
                    rolled up, especially when stopped in gridlock traffic, to
                    prevent grab-and-dash thefts.
                  </p>
                </div>

                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Skip Public Transit
                  </h4>
                  <p className="text-green-700 leading-relaxed">
                    While the light rail and public minibuses are cheap, they
                    are extremely crowded and are notorious hotspots for
                    aggressive pickpocketing. Stick to private rides.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Health Precautions Tab */}
          {activeTab === "health" && (
            <div>
              <h3 className="text-xl font-semibold text-green-800 mb-6">
                Health Precautions
              </h3>

              <div className="space-y-6">
                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Water Safety
                  </h4>
                  <p className="text-green-700 leading-relaxed">
                    Never drink the tap water. Stick exclusively to sealed,
                    bottled water for drinking and brushing your teeth. All
                    Kuriftu resorts provide complimentary bottled water.
                  </p>
                </div>

                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Altitude Awareness
                  </h4>
                  <p className="text-green-700 leading-relaxed">
                    Addis Ababa sits at over 2,300 meters (7,500 feet). If you
                    aren't used to high altitudes, take it easy for your first
                    couple of days, stay hydrated, and don't overexert yourself
                    to avoid altitude sickness.
                  </p>
                </div>

                <div className="bg-green-50 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Travel Insurance
                  </h4>
                  <p className="text-green-700 leading-relaxed">
                    Comprehensive travel insurance is highly recommended. Ensure
                    it covers medical evacuation, as the nearest high-level
                    medical facilities may require transport.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Emergency Numbers Tab */}
          {activeTab === "emergency" && (
            <div>
              <h3 className="text-xl font-semibold text-green-800 mb-6">
                Essential Emergency Numbers
              </h3>

              <p className="text-green-700 mb-6">
                Save these local numbers in your phone immediately. Note that
                standard 911 will often redirect, but the direct local lines are
                generally more reliable.
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="border border-green-100 rounded-lg p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-green-800 font-medium">
                      Tourist Police
                    </span>
                    <span className="text-green-700 font-bold text-lg">
                      8335
                    </span>
                  </div>
                  <p className="text-green-500 text-xs mt-1">
                    English-friendly support
                  </p>
                </div>

                <div className="border border-green-100 rounded-lg p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-green-800 font-medium">
                      Police Emergency
                    </span>
                    <span className="text-green-700 font-bold text-lg">
                      991
                    </span>
                  </div>
                </div>

                <div className="border border-green-100 rounded-lg p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-green-800 font-medium">
                      Ambulance (Red Cross)
                    </span>
                    <span className="text-green-700 font-bold text-lg">
                      907
                    </span>
                  </div>
                </div>

                <div className="border border-green-100 rounded-lg p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-green-800 font-medium">
                      Fire Brigade
                    </span>
                    <span className="text-green-700 font-bold text-lg">
                      939
                    </span>
                  </div>
                </div>

                <div className="border border-green-100 rounded-lg p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-green-800 font-medium">
                      Traffic Police
                    </span>
                    <span className="text-green-700 font-bold text-lg">
                      945
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-green-50 rounded-lg p-5">
                <h4 className="text-lg font-semibold text-green-800 mb-3">
                  Local SIM Card Recommendation
                </h4>
                <p className="text-green-700 leading-relaxed">
                  It is highly recommended to get a local SIM card (Ethio
                  Telecom or Safaricom) at the airport when you arrive so you
                  always have data to call a ride or access maps. Adey AI can
                  help you with SIM card setup.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Quick Tips */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border border-green-100 rounded-lg p-4">
            <h4 className="font-semibold text-green-800 mb-1">
              Stay Connected
            </h4>
            <p className="text-green-600 text-sm">
              Get a local SIM card at the airport for reliable data and
              ride-hailing apps.
            </p>
          </div>
          <div className="border border-green-100 rounded-lg p-4">
            <h4 className="font-semibold text-green-800 mb-1">
              Share Your Location
            </h4>
            <p className="text-green-600 text-sm">
              Let someone know your plans and share your location when traveling
              to new areas.
            </p>
          </div>
          <div className="border border-green-100 rounded-lg p-4">
            <h4 className="font-semibold text-green-800 mb-1">
              Trust Your Instincts
            </h4>
            <p className="text-green-600 text-sm">
              If a situation feels uncomfortable, remove yourself from it
              immediately.
            </p>
          </div>
        </div>

        {/* Emergency Contact Card */}
        <div className="mt-6 bg-red-50 border border-red-200 rounded-lg p-5">
          <h4 className="font-semibold text-red-800 mb-2">
            In Case of Emergency
          </h4>
          <p className="text-red-700 text-sm mb-3">
            Save these numbers in your phone now. Adey AI can also help connect
            you with the appropriate services if needed.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-sm">
            <div>
              <span className="font-medium text-red-800">Tourist Police:</span>{" "}
              <span className="text-red-700">8335</span>
            </div>
            <div>
              <span className="font-medium text-red-800">Police:</span>{" "}
              <span className="text-red-700">991</span>
            </div>
            <div>
              <span className="font-medium text-red-800">Ambulance:</span>{" "}
              <span className="text-red-700">907</span>
            </div>
            <div>
              <span className="font-medium text-red-800">Fire:</span>{" "}
              <span className="text-red-700">939</span>
            </div>
            <div>
              <span className="font-medium text-red-800">Traffic:</span>{" "}
              <span className="text-red-700">945</span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-green-50 text-green-600 mt-12 py-8 border-t border-green-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm">Kuriftu Resorts • Guest Safety Information</p>
          <p className="text-xs mt-2 text-green-500">
            Adey AI Concierge • Your Safety is Our Priority
          </p>
        </div>
      </footer>
    </div>
  );
}
