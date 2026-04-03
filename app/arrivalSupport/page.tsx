"use client";

import Link from "next/link";
import { useState } from "react";

export default function ArrivalSupport() {
  const [selectedLocation, setSelectedLocation] = useState("bishoftu");

  const locations = [
    {
      id: "bishoftu",
      name: "Kuriftu Resort Bishoftu",
      airport: "Addis Ababa Bole (ADD)",
      distance: "52 km",
    },
    {
      id: "lake-tana",
      name: "Kuriftu Resort Lake Tana",
      airport: "Bahir Dar (BJR)",
      distance: "Local",
    },
    {
      id: "african-village",
      name: "Kuriftu African Village",
      airport: "Addis Ababa Bole (ADD)",
      distance: "30 km",
    },
    {
      id: "lake-ziway",
      name: "Kuriftu Resort Lake Ziway",
      airport: "Addis Ababa Bole (ADD)",
      distance: "160 km",
    },
    {
      id: "addis-ababa",
      name: "Kuriftu Addis Ababa",
      airport: "Addis Ababa Bole (ADD)",
      distance: "15 km",
    },
  ];

  const locationDetails = {
    bishoftu: {
      name: "Kuriftu Resort & Spa Bishoftu (Debre Zeyit)",
      airport: "Addis Ababa Bole International Airport (ADD)",
      distance: "52 km",
      travelTime: "Approximately 45-60 minutes",
      cost: "$75 USD per vehicle (roundtrip)",
      availability: "24 hours a day",
      notes:
        "Surcharge applies. Must be scheduled ahead of time due to distance from Addis Ababa.",
    },
    "lake-tana": {
      name: "Kuriftu Resort & Spa Lake Tana (Bahir Dar)",
      airport: "Bahir Dar Airport (BJR)",
      distance: "Local",
      travelTime: "Approximately 15-20 minutes",
      cost: "Free",
      availability: "24 hours a day",
      notes:
        "Complimentary airport shuttle included with your stay. Driver will meet you at arrivals.",
    },
    "african-village": {
      name: "Kuriftu Resort & Spa African Village (Gefersa)",
      airport: "Addis Ababa Bole International Airport (ADD)",
      distance: "30 km",
      travelTime: "Approximately 45 minutes",
      cost: "Free",
      availability: "Upon request, advance coordination required",
      notes:
        "Complimentary shuttle available with advance coordination. Contact front desk before arrival.",
    },
    "lake-ziway": {
      name: "Kuriftu Resort & Spa Lake Ziway",
      airport: "Addis Ababa Bole International Airport (ADD)",
      distance: "160 km",
      travelTime: "Approximately 2-2.5 hours",
      cost: "$120 USD per vehicle (one way)",
      availability: "24 hours a day",
      notes:
        "Private transfer required. Book at least 24 hours in advance. Scenic drive through Ethiopian countryside.",
    },
    "addis-ababa": {
      name: "Kuriftu Addis Ababa (Haile Resort)",
      airport: "Addis Ababa Bole International Airport (ADD)",
      distance: "15 km",
      travelTime: "Approximately 20-30 minutes",
      cost: "$30 USD per vehicle (one way)",
      availability: "24 hours a day",
      notes: "Convenient city location. Taxis also available at airport.",
    },
  };

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-50 bg-white border-b border-green-100">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-lg font-bold">A</span>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-green-800">
                  Arrival Support
                </h1>
                <p className="text-xs text-green-500">
                  Airport pickup & transfer information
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

      <main className="max-w-7xl mx-auto px-6 py-8 md:py-12">
        <div className="bg-green-50 rounded-2xl p-8 mb-8 border border-green-100">
          <h2 className="text-2xl md:text-3xl font-bold text-green-800 mb-4">
            Airport Pickup Service
          </h2>
          <p className="text-green-700 leading-relaxed">
            Kuriftu Resort offers airport transfer services across all locations
            in Ethiopia. Whether you're arriving at Addis Ababa Bole
            International Airport or regional airports, our professional drivers
            will welcome you and ensure a smooth journey to your chosen resort.
            Services vary by location, with some resorts offering complimentary
            transfers.
          </p>
        </div>

        <div className="mb-8">
          <h3 className="text-lg font-semibold text-green-800 mb-4">
            Select Your Resort Location
          </h3>
          <div className="flex flex-wrap gap-3">
            {locations.map((location) => (
              <button
                key={location.id}
                onClick={() => setSelectedLocation(location.id)}
                className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  selectedLocation === location.id
                    ? "bg-green-600 text-white shadow-md"
                    : "border border-green-200 text-green-600 hover:bg-green-50"
                }`}
              >
                {location.name}
              </button>
            ))}
          </div>
        </div>

        <div className="border border-green-100 rounded-xl overflow-hidden mb-8">
          <div className="bg-green-50 px-6 py-4 border-b border-green-100">
            <h3 className="text-xl font-semibold text-green-800">
              {locationDetails[selectedLocation].name}
            </h3>
            <p className="text-green-600 text-sm mt-1">
              {locationDetails[selectedLocation].airport}
            </p>
          </div>

          <div className="p-6 md:p-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="border-b border-green-100 pb-3">
                  <p className="text-sm text-green-500 mb-1">Distance</p>
                  <p className="text-green-800 font-medium">
                    {locationDetails[selectedLocation].distance}
                  </p>
                </div>
                <div className="border-b border-green-100 pb-3">
                  <p className="text-sm text-green-500 mb-1">Travel Time</p>
                  <p className="text-green-800 font-medium">
                    {locationDetails[selectedLocation].travelTime}
                  </p>
                </div>
                <div className="border-b border-green-100 pb-3">
                  <p className="text-sm text-green-500 mb-1">Cost</p>
                  <p className="text-green-800 font-medium">
                    {locationDetails[selectedLocation].cost}
                  </p>
                </div>
                <div className="border-b border-green-100 pb-3">
                  <p className="text-sm text-green-500 mb-1">Availability</p>
                  <p className="text-green-800 font-medium">
                    {locationDetails[selectedLocation].availability}
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-green-50 rounded-lg p-4">
                  <h4 className="font-semibold text-green-800 mb-2">
                    Important Notes
                  </h4>
                  <p className="text-green-700 text-sm">
                    {locationDetails[selectedLocation].notes}
                  </p>
                </div>
                <div className="bg-green-50 rounded-lg p-4">
                  <h4 className="font-semibold text-green-800 mb-2">
                    Vehicle Information
                  </h4>
                  <ul className="space-y-1 text-green-700 text-sm">
                    <li>• Comfortable sedan (up to 3 passengers)</li>
                    <li>• Family SUV/van (up to 6 passengers)</li>
                    <li>• Complimentary bottled water provided</li>
                    <li>• Driver tracks flight arrivals</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border border-green-100 rounded-xl p-6 md:p-8 mb-8">
          <h3 className="text-xl font-semibold text-green-800 mb-4">
            How to Arrange Your Pickup
          </h3>
          <p className="text-green-700 mb-4">
            Kuriftu requires advance coordination for all airport transfers.
            Please contact the property directly with your flight arrival
            details prior to your travel dates.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="border border-green-100 rounded-lg p-4">
              <h4 className="font-semibold text-green-800 mb-3">
                Via Adey AI (Recommended)
              </h4>
              <ul className="space-y-2 text-green-700 text-sm">
                <li>• Ask Adey: "I need airport pickup"</li>
                <li>• Provide your flight number and arrival date</li>
                <li>• Specify which Kuriftu location</li>
                <li>• Adey will confirm the booking</li>
              </ul>
            </div>

            <div className="border border-green-100 rounded-lg p-4">
              <h4 className="font-semibold text-green-800 mb-3">
                Direct Booking
              </h4>
              <ul className="space-y-2 text-green-700 text-sm">
                <li>
                  • Contact resort reception at least 24 hours before arrival
                </li>
                <li>• Email: reservations@kurifturesorts.com</li>
                <li>
                  • Phone: Use the contact number on your booking confirmation
                </li>
                <li>
                  • Provide: Flight number, arrival time, passenger count,
                  luggage
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border border-green-100 rounded-xl p-6 md:p-8 mb-8">
          <h3 className="text-xl font-semibold text-green-800 mb-4">
            Airport Meeting Point
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-green-800 mb-2">
                Addis Ababa Bole International Airport (ADD)
              </h4>
              <ul className="space-y-2 text-green-700 text-sm">
                <li>• Driver waits at Arrivals Hall with your name sign</li>
                <li>• Meeting point just after baggage claim and customs</li>
                <li>
                  • International flights: Allow 1 hour for customs clearance
                </li>
                <li>• Drivers monitor flights for delays or early arrivals</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-green-800 mb-2">
                Regional Airports (Bahir Dar, etc.)
              </h4>
              <ul className="space-y-2 text-green-700 text-sm">
                <li>• Driver meets you at the small arrivals area</li>
                <li>• Clear signage with resort name and your name</li>
                <li>• Luggage assistance provided</li>
                <li>• Quick transfer to the resort</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Quick Tips */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border border-green-100 rounded-lg p-4">
            <h4 className="font-semibold text-green-800 mb-1">
              Book in Advance
            </h4>
            <p className="text-green-600 text-sm">
              Arrange your pickup at least 24 hours before arrival to ensure
              availability.
            </p>
          </div>
          <div className="border border-green-100 rounded-lg p-4">
            <h4 className="font-semibold text-green-800 mb-1">
              Provide Flight Details
            </h4>
            <p className="text-green-600 text-sm">
              Share your flight number so drivers can track any delays or
              schedule changes.
            </p>
          </div>
          <div className="border border-green-100 rounded-lg p-4">
            <h4 className="font-semibold text-green-800 mb-1">
              Keep Contact Handy
            </h4>
            <p className="text-green-600 text-sm">
              Save the driver's contact number provided in your confirmation
              email.
            </p>
          </div>
        </div>

        {/* Contact Support */}
        <div className="mt-8 bg-green-50 rounded-lg p-5 border border-green-100">
          <h4 className="font-semibold text-green-800 mb-2">
            Need Assistance?
          </h4>
          <p className="text-green-700 text-sm mb-3">
            If you have questions about airport pickup or need to modify your
            transfer, contact Kuriftu guest services:
          </p>
          <div className="flex flex-wrap gap-4">
            <span className="text-green-600 text-sm">
              📧 reservations@kurifturesorts.com
            </span>
            <span className="text-green-600 text-sm">📞 +251-XXX-XXXXXX</span>
            <span className="text-green-600 text-sm">💬 Chat with Adey AI</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-green-50 text-green-600 mt-12 py-8 border-t border-green-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm">Kuriftu Resorts • Airport Transfer Services</p>
          <p className="text-xs mt-2 text-green-500">
            Adey AI Concierge • Your Travel Companion
          </p>
        </div>
      </footer>
    </div>
  );
}
