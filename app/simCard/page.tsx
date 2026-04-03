"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function SimCard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "ethio-telecom", label: "Ethio Telecom" },
    { id: "safaricom", label: "Safaricom Ethiopia" },
    { id: "esim", label: "eSIM Options" },
    { id: "tips", label: "Tips & Recommendations" },
  ];

  const handleImageError = (imageId: string) => {
    setImageErrors((prev) => ({ ...prev, [imageId]: true }));
    console.warn(`Failed to load image: ${imageId}`);
  };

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
                  SIM Card Guide
                </h1>
                <p className="text-xs text-green-500">
                  Stay connected during your Ethiopian journey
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
            Get Connected in Ethiopia
          </h2>
          <p className="text-green-700 leading-relaxed">
            Purchasing a SIM card at Addis Ababa Bole International Airport
            (ADD) is the most efficient way to get connected as soon as you
            land. With both major operators available, you can choose the best
            plan for your needs and stay connected throughout your Ethiopian
            adventure.
          </p>
        </div>

        <div className="mb-8 border border-green-100 rounded-xl overflow-hidden">
          <div className="bg-green-50 px-6 py-3 border-b border-green-100">
            <h3 className="font-semibold text-green-800">
              Airport Kiosk Location
            </h3>
            <p className="text-xs text-green-600">
              Arrivals Hall, Bole International Airport
            </p>
          </div>
          <div className="relative h-64 md:h-80 bg-gradient-to-br from-green-100 to-green-200">
            <div className="w-full h-full flex flex-col items-center justify-center">
              <div className="text-center">
                <p className="text-green-700 font-medium">
                  SIM Card Kiosks Location
                </p>
                <p className="text-green-600 text-sm mt-1">
                  Located in Arrivals Hall, after customs
                </p>
                <p className="text-green-500 text-xs mt-2">
                  Open 24/7 for all international flights
                </p>
              </div>
            </div>
          </div>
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
          {activeTab === "overview" && (
            <div>
              <h3 className="text-xl font-semibold text-green-800 mb-6">
                Airport SIM Card Purchase
              </h3>

              <div className="space-y-6">
                <div className="bg-green-50 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Location & Hours
                  </h4>
                  <p className="text-green-700 leading-relaxed">
                    Immediately after you clear customs and enter the Arrivals
                    Hall, you will see official kiosks for both Ethio Telecom
                    and Safaricom Ethiopia. These kiosks are located directly in
                    front of the exit doors and are generally open 24/7 to
                    accommodate international flights arriving at all hours.
                  </p>
                </div>

                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Registration Requirements
                  </h4>
                  <ul className="space-y-2 text-green-700">
                    <li>
                      • Present your original passport (digital copies not
                      accepted)
                    </li>
                    <li>
                      • Ensure your phone is network-unlocked before arrival
                    </li>
                    <li>
                      • Cash accepted (USD or Euro preferred for tourist
                      packages)
                    </li>
                    <li>
                      • International credit/debit cards now widely accepted
                    </li>
                    <li>• Contactless payments available at most kiosks</li>
                  </ul>
                </div>

                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Quick Comparison
                  </h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="border border-green-100 rounded-lg p-3">
                      <p className="font-medium text-green-800">
                        Ethio Telecom
                      </p>
                      <p className="text-sm text-green-600 mt-1">
                        Best for nationwide coverage
                      </p>
                      <p className="text-sm text-green-600">
                        Excellent in rural areas
                      </p>
                    </div>
                    <div className="border border-green-100 rounded-lg p-3">
                      <p className="font-medium text-green-800">
                        Safaricom Ethiopia
                      </p>
                      <p className="text-sm text-green-600 mt-1">
                        High-speed 4G/5G in cities
                      </p>
                      <p className="text-sm text-green-600">
                        Best for Addis Ababa
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Ethio Telecom Tab */}
          {activeTab === "ethio-telecom" && (
            <div>
              <h3 className="text-xl font-semibold text-green-800 mb-6">
                Ethio Telecom
              </h3>

              <div className="mb-6 border border-green-100 rounded-xl overflow-hidden">
                <div className="bg-green-50 px-6 py-3 border-b border-green-100">
                  <h4 className="font-semibold text-green-800">
                    Ethio Telecom Kiosk
                  </h4>
                  <p className="text-xs text-green-600">
                    Located in Arrivals Hall, Bole International Airport
                  </p>
                </div>
                <div className="relative h-56 bg-gradient-to-br from-green-100 to-green-200">
                  {!imageErrors["ethio"] ? (
                    <Image
                      src="/images/tele.png"
                      alt="Ethio Telecom kiosk at Addis Ababa Airport"
                      fill
                      className="object-contain p-4"
                      onError={() => handleImageError("ethio")}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 mx-auto mb-3 bg-green-200 rounded-full flex items-center justify-center">
                          <span className="text-3xl">📱</span>
                        </div>
                        <p className="text-green-700 font-medium">
                          Ethio Telecom
                        </p>
                        <p className="text-green-600 text-sm">
                          Kiosk in Arrivals Hall
                        </p>
                        <p className="text-green-500 text-xs mt-1">
                          Green branding • Nationwide coverage
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-green-50 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Network Overview
                  </h4>
                  <p className="text-green-700 leading-relaxed">
                    Ethio Telecom is the long-standing state provider and is
                    widely recommended if you plan to travel outside of Addis
                    Ababa. Their network coverage extends to remote and rural
                    areas, making them the preferred choice for travelers
                    exploring beyond the capital.
                  </p>
                </div>

                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    International Visitor Plans
                  </h4>
                  <div className="space-y-4">
                    <div className="border border-green-100 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-green-800">
                          Weekly Plan
                        </span>
                        <span className="text-green-700 font-bold">
                          ~$10 USD
                        </span>
                      </div>
                      <ul className="space-y-1 text-green-600 text-sm">
                        <li>• 30GB data</li>
                        <li>• 300 minutes local calls</li>
                        <li>• Perfect for short stays</li>
                      </ul>
                    </div>

                    <div className="border border-green-100 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-green-800">
                          Monthly Unlimited Plan
                        </span>
                        <span className="text-green-700 font-bold">
                          ~$40 USD
                        </span>
                      </div>
                      <ul className="space-y-1 text-green-600 text-sm">
                        <li>• Unlimited data</li>
                        <li>• Unlimited local calls</li>
                        <li>• Small allowance for international minutes</li>
                        <li>• Best for extended stays</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Best For
                  </h4>
                  <p className="text-green-700">
                    Travelers planning to visit rural areas, national parks, or
                    regions outside Addis Ababa. Excellent nationwide coverage.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Safaricom Ethiopia Tab */}
          {activeTab === "safaricom" && (
            <div>
              <h3 className="text-xl font-semibold text-green-800 mb-6">
                Safaricom Ethiopia
              </h3>

              <div className="mb-6 border border-green-100 rounded-xl overflow-hidden">
                <div className="bg-green-50 px-6 py-3 border-b border-green-100">
                  <h4 className="font-semibold text-green-800">
                    Safaricom Ethiopia Kiosk
                  </h4>
                  <p className="text-xs text-green-600">
                    Located in Arrivals Hall, Bole International Airport
                  </p>
                </div>
                <div className="relative h-56 bg-gradient-to-br from-green-100 to-green-200">
                  {!imageErrors["safaricom"] ? (
                    <Image
                      src="/images/safari.jpg"
                      alt="Safaricom Ethiopia kiosk at Addis Ababa Airport"
                      fill
                      className="object-contain p-4"
                      onError={() => handleImageError("safaricom")}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 mx-auto mb-3 bg-green-200 rounded-full flex items-center justify-center">
                          <span className="text-3xl">📶</span>
                        </div>
                        <p className="text-green-700 font-medium">
                          Safaricom Ethiopia
                        </p>
                        <p className="text-green-600 text-sm">
                          Kiosk in Arrivals Hall
                        </p>
                        <p className="text-green-500 text-xs mt-1">
                          Green branding • 5G in Addis
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-green-50 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Network Overview
                  </h4>
                  <p className="text-green-700 leading-relaxed">
                    Safaricom Ethiopia is a newer entrant known for high-speed
                    4G and 5G connectivity within major urban centers. While
                    their network is excellent in Addis Ababa, it is currently
                    less reliable in remote or rural areas compared to Ethio
                    Telecom.
                  </p>
                </div>

                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Tourist Plans
                  </h4>
                  <div className="space-y-4">
                    <div className="border border-green-100 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-green-800">
                          Starter Package
                        </span>
                        <span className="text-green-700 font-bold">
                          ~$5 USD
                        </span>
                      </div>
                      <ul className="space-y-1 text-green-600 text-sm">
                        <li>• 5GB data</li>
                        <li>• Local call minutes</li>
                        <li>• Perfect for light users</li>
                      </ul>
                    </div>

                    <div className="border border-green-100 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-green-800">
                          Premium Package
                        </span>
                        <span className="text-green-700 font-bold">
                          ~$10 USD
                        </span>
                      </div>
                      <ul className="space-y-1 text-green-600 text-sm">
                        <li>• 15-20GB data</li>
                        <li>• Generous call minutes</li>
                        <li>• High-speed 4G/5G connectivity</li>
                        <li>• Best for urban travelers</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Best For
                  </h4>
                  <p className="text-green-700">
                    Travelers staying primarily in Addis Ababa or major cities
                    who prioritize high-speed data and modern network
                    infrastructure.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* eSIM Options Tab */}
          {activeTab === "esim" && (
            <div>
              <h3 className="text-xl font-semibold text-green-800 mb-6">
                eSIM Options
              </h3>

              <div className="space-y-6">
                <div className="bg-green-50 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    eSIM Availability
                  </h4>
                  <p className="text-green-700 leading-relaxed">
                    If your device supports it, eSIMs are now more widely
                    available at airport kiosks, allowing you to keep your home
                    SIM card in your phone. This is an excellent option for
                    travelers who want to maintain their primary number while
                    having local data access.
                  </p>
                </div>

                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Benefits of eSIM
                  </h4>
                  <ul className="space-y-2 text-green-700">
                    <li>• Keep your home SIM active</li>
                    <li>• No physical SIM to swap or lose</li>
                    <li>• Quick digital activation</li>
                    <li>• Easy to switch between plans</li>
                    <li>• Available at airport kiosks</li>
                  </ul>
                </div>

                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Physical SIM Cards
                  </h4>
                  <p className="text-green-700">
                    If you prefer a physical SIM, starter cards are often
                    provided for free or for a nominal fee of about $1 USD when
                    bundled with a data package. Both Ethio Telecom and
                    Safaricom offer starter kits at their airport kiosks.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Tips & Recommendations Tab */}
          {activeTab === "tips" && (
            <div>
              <h3 className="text-xl font-semibold text-green-800 mb-6">
                Tips & Recommendations
              </h3>

              <div className="space-y-6">
                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Before You Arrive
                  </h4>
                  <ul className="space-y-2 text-green-700">
                    <li>• Ensure your phone is network-unlocked</li>
                    <li>• Check if your device supports eSIM</li>
                    <li>• Have your passport ready for registration</li>
                    <li>• Bring some USD cash as backup payment</li>
                  </ul>
                </div>

                <div className="border border-green-100 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    At the Airport
                  </h4>
                  <ul className="space-y-2 text-green-700">
                    <li>
                      • Visit kiosks immediately after customs in Arrivals Hall
                    </li>
                    <li>• Kiosks are open 24/7 for all flight arrivals</li>
                    <li>
                      • Staff will handle registration and activation on the
                      spot
                    </li>
                    <li>
                      • International credit/debit cards now widely accepted
                    </li>
                  </ul>
                </div>

                <div className="bg-green-50 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Which Provider to Choose?
                  </h4>
                  <div className="space-y-3">
                    <div className="border border-green-100 rounded-lg p-3">
                      <p className="font-medium text-green-800">
                        Choose Ethio Telecom if:
                      </p>
                      <p className="text-sm text-green-600">
                        You plan to travel outside Addis Ababa, visit rural
                        areas, or need nationwide coverage.
                      </p>
                    </div>
                    <div className="border border-green-100 rounded-lg p-3">
                      <p className="font-medium text-green-800">
                        Choose Safaricom if:
                      </p>
                      <p className="text-sm text-green-600">
                        You're staying primarily in Addis Ababa or major cities
                        and prioritize high-speed data.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">
                    Additional Tips
                  </h4>
                  <ul className="space-y-2 text-green-700">
                    <li>• Keep your SIM card registration confirmation</li>
                    <li>
                      • Top-up credit can be purchased at any convenience store
                    </li>
                    <li>• Ask Adey AI for help with mobile data setup</li>
                    <li>• Use ride-hailing apps with your local number</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Quick Tips */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border border-green-100 rounded-lg p-4">
            <h4 className="font-semibold text-green-800 mb-1">
              Unlock Your Phone
            </h4>
            <p className="text-green-600 text-sm">
              Ensure your phone is network-unlocked before traveling to
              Ethiopia.
            </p>
          </div>
          <div className="border border-green-100 rounded-lg p-4">
            <h4 className="font-semibold text-green-800 mb-1">
              Bring Your Passport
            </h4>
            <p className="text-green-600 text-sm">
              Original passport required for SIM registration. Copies not
              accepted.
            </p>
          </div>
          <div className="border border-green-100 rounded-lg p-4">
            <h4 className="font-semibold text-green-800 mb-1">Consider eSIM</h4>
            <p className="text-green-600 text-sm">
              eSIMs let you keep your home number active while using local data.
            </p>
          </div>
        </div>

        {/* Summary Card */}
        <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-5">
          <h4 className="font-semibold text-green-800 mb-2">Quick Summary</h4>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-green-700">
                <span className="font-medium">Location:</span> Arrivals Hall,
                Bole International Airport
              </p>
              <p className="text-green-700 mt-1">
                <span className="font-medium">Hours:</span> 24/7
              </p>
              <p className="text-green-700 mt-1">
                <span className="font-medium">Payment:</span> Cash (USD/Euro) or
                Credit Card
              </p>
            </div>
            <div>
              <p className="text-green-700">
                <span className="font-medium">Requirements:</span> Original
                passport, unlocked phone
              </p>
              <p className="text-green-700 mt-1">
                <span className="font-medium">Providers:</span> Ethio Telecom,
                Safaricom Ethiopia
              </p>
              <p className="text-green-700 mt-1">
                <span className="font-medium">Price Range:</span> $5 - $40 USD
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-green-50 text-green-600 mt-12 py-8 border-t border-green-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm">
            Kuriftu Resorts • Stay Connected in Ethiopia
          </p>
          <p className="text-xs mt-2 text-green-500">
            Adey AI Concierge • Your Travel Companion
          </p>
        </div>
      </footer>
    </div>
  );
}
