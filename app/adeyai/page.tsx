"use client";

import Script from "next/script";
import Link from "next/link";

export default function AdeyAI() {
  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-green-100">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-yellow-400 rounded-xl flex items-center justify-center shadow-sm">
                <span className="text-xl">🌼</span>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-green-800">
                  Adey AI
                </h1>
                <p className="text-xs text-green-500">Your Travel Companion</p>
              </div>
            </div>

            {/* Navigation */}
            <Link
              href="/"
              className="flex items-center gap-2 text-green-600 hover:text-yellow-500 transition-colors text-sm font-medium group"
            >
              <span className="group-hover:-translate-x-1 transition-transform">
                ←
              </span>
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        <div className="bg-white rounded-2xl border border-green-100 shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-green-50 to-yellow-50 px-6 py-3 border-b border-green-100">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse"></div>
                <div className="absolute inset-0 w-2.5 h-2.5 bg-green-400 rounded-full animate-ping opacity-75"></div>
              </div>
              <div>
                <h2 className="text-base font-semibold text-green-800">
                  Chat with Adey
                </h2>
                <p className="text-xs text-green-500">Online • Ready to help</p>
              </div>
            </div>
          </div>

          {/* Iframe */}
          <div className="relative">
            <iframe
              id="JotFormIFrame-019d25e8c5dd744db503a0bd42ca61de3b12"
              title="Adey — Your Travel Companion"
              allow="geolocation; microphone; camera; fullscreen"
              src="https://agent.jotform.com/019d25e8c5dd744db503a0bd42ca61de3b12?embedMode=iframe&autofocus=1&background=1&shadow=0"
              className="w-full h-[500px] md:h-[550px] border-0"
              scrolling="no"
            />

            {/* Loading Overlay */}
            <div className="absolute inset-0 bg-white/90 backdrop-blur-sm flex items-center justify-center pointer-events-none opacity-0 animate-fadeOut">
              <div className="text-center">
                <div className="inline-flex items-center gap-2 bg-green-100 px-4 py-2 rounded-full">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce delay-200"></div>
                  <span className="text-sm text-green-700 ml-2">
                    Loading Adey...
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
          {["Flight Info", "Book Room", "Transport", "Food Guide"].map(
            (tip, i) => (
              <div
                key={i}
                className="bg-green-50 hover:bg-yellow-50 border border-green-100 hover:border-yellow-200 rounded-lg px-3 py-2 text-center transition-all cursor-pointer group"
              >
                <p className="text-xs font-medium text-green-700 group-hover:text-yellow-600 transition-colors">
                  {tip}
                </p>
              </div>
            ),
          )}
        </div>
      </main>

      <footer className="border-t border-green-100 bg-white mt-8">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-sm text-green-500">🌼</span>
              <span className="text-xs text-green-400">
                Kuriftu Resorts • Adey AI Concierge
              </span>
            </div>
            <div className="flex gap-5">
              <Link
                href="#"
                className="text-xs text-green-400 hover:text-yellow-500 transition"
              >
                Privacy
              </Link>
              <Link
                href="#"
                className="text-xs text-green-400 hover:text-yellow-500 transition"
              >
                Terms
              </Link>
              <Link
                href="#"
                className="text-xs text-green-400 hover:text-yellow-500 transition"
              >
                Support
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Scripts */}
      <Script
        src="https://cdn.jotfor.ms/s/umd/a23e6b0e5a7/for-form-embed-handler.js"
        strategy="afterInteractive"
      />

      <Script id="jotform-handler" strategy="afterInteractive">
        {`
          window.jotformEmbedHandler(
            "iframe[id='JotFormIFrame-019d25e8c5dd744db503a0bd42ca61de3b12']",
            "https://www.jotform.com"
          );
        `}
      </Script>

      <style jsx>{`
        @keyframes fadeOut {
          0% {
            opacity: 1;
          }
          70% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            visibility: hidden;
          }
        }
        .animate-fadeOut {
          animation: fadeOut 2s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
