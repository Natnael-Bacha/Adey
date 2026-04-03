"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import Image from "next/image";
import img from "../public/images/kuriftu.webp";
import scannerImg from "../public/images/scanner.png";

interface CardItem {
  title: string;
  icon: string;
  href?: string;
  internal?: boolean;
}

export default function Home() {
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const fullText = "Welcome to Kuriftu Resorts";

  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < fullText.length) {
        setDisplayText(fullText.slice(0, i + 1));
        i++;
      } else {
        setIsTyping(false);
        clearInterval(typingInterval);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, []);

  const cards: CardItem[] = [
    {
      title: "Pick Destination",
      icon: "🎮",
      href: "/pickDestination",
      internal: true,
    },
    {
      title: "Pre-flight Info",
      icon: "✈️",
      href: "/preFlightInfo",
      internal: true,
    },
    {
      title: "Book a Room",
      icon: "🏨",
      href: "https://book.travelbookgroup.com/premium/group_index.html?id_stile=22372&tst_prntz=si&headvar=ok&lingua_int=eng&id_gruppo=31028&dc_gruppo=2281",
    },
    { title: "Visa Issues", icon: "📄", href: "/vissaIssues", internal: true },
    { title: "SIM Card", icon: "📱", href: "/simCard", internal: true },
    {
      title: "Arrival Support",
      icon: "🚗",
      href: "/arrivalSupport",
      internal: true,
    },
    {
      title: "Dining",
      icon: "🍛",
      href: "/dining",
      internal: true,
    },
    { title: "Safety", icon: "🛡️", href: "/safety", internal: true },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Image */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={img}
            alt="Kuriftu Resort"
            fill
            className="object-cover"
            priority
          />

          <div className="absolute inset-0 bg-gradient-to-br from-green-900/30 via-green-800/20 to-yellow-800/30"></div>
        </div>

        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-green-300 blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-yellow-300 blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-md px-6 py-3 rounded-full shadow-lg mb-8 border border-yellow-300/50">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-base md:text-lg font-medium text-green-800">
                {displayText}
                {isTyping && (
                  <span className="inline-block w-0.5 h-5 ml-1 bg-green-500 animate-pulse"></span>
                )}
              </span>
            </div>

            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6">
              <span className="text-white drop-shadow-lg">Adey</span>
              <span className="text-white drop-shadow-lg"> AI</span>
              <br />
              <span className="text-yellow-300 drop-shadow-lg">Concierge</span>
            </h1>

            <p className="text-xl md:text-2xl text-white mb-8 font-medium drop-shadow-lg">
              Your Personal Travel Companion
            </p>

            <p className="text-lg text-white max-w-2xl mx-auto leading-relaxed bg-black/20 backdrop-blur-md px-6 py-3 rounded-2xl">
              Experience Ethiopia with confidence. Adey AI is your intelligent
              guide, ready to assist with everything from pre-flight preparation
              to local discoveries.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
              <Link
                href="/adeyai"
                className="group inline-flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-yellow-400 hover:from-green-600 hover:to-yellow-500 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <span>Chat with Adey</span>
              </Link>
              <Link
                href="/adeyMarket"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/50 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300"
              >
                <span>Explore Market</span>
                <span>🛒</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 120"
            className="w-full h-auto"
          >
            <path
              fill="#ffffff"
              fillOpacity="1"
              d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
            ></path>
          </svg>
        </div>
      </div>

      {/* Services Grid */}
      <main className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <span className="text-yellow-500 font-semibold text-sm uppercase tracking-wider">
            Services
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-green-700 mt-2 mb-4">
            How Adey Helps You
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-yellow-400 mx-auto rounded-full"></div>
          <p className="mt-6 text-green-600 max-w-2xl mx-auto">
            Everything you need for a seamless Ethiopian journey
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {cards.map((card, index) => {
            const CardContent = (
              <div
                className="group bg-white rounded-2xl border border-green-200 hover:border-yellow-400 p-6 text-center transition-all duration-300 hover:shadow-xl cursor-pointer"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {card.icon}
                </div>
                <h3 className="text-sm font-medium text-green-700 group-hover:text-yellow-600 transition-colors">
                  {card.title}
                </h3>
              </div>
            );

            if (card.href) {
              if (card.internal) {
                return (
                  <Link key={card.title} href={card.href}>
                    {CardContent}
                  </Link>
                );
              } else {
                return (
                  <a
                    key={card.title}
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {CardContent}
                  </a>
                );
              }
            }
            return <div key={card.title}>{CardContent}</div>;
          })}
        </div>

        <div className="mt-16">
          <Link href="/adeyLens">
            <div className="relative group cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-yellow-400 rounded-3xl blur-2xl opacity-0 group-hover:opacity-50 transition-all duration-500"></div>

              {/* Main container */}
              <div className="relative bg-gradient-to-r from-green-50 to-yellow-50 rounded-3xl p-8 border border-green-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform group-hover:scale-[1.02]">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                  {/* Left side - Text content */}
                  <div className="flex-1 text-center md:text-left">
                    <div className="inline-flex items-center gap-2 bg-green-500/10 backdrop-blur-sm px-4 py-2 rounded-full mb-4 border border-green-200">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                      </span>
                      <span className="text-sm font-medium text-green-700">
                        NEW FEATURE
                      </span>
                    </div>

                    <h3 className="text-3xl md:text-4xl font-bold text-green-800 mb-3">
                      Adey Lens
                    </h3>

                    <p className="text-green-700 text-lg mb-4">
                      Scan, Identify, Discover
                    </p>

                    <p className="text-green-600 max-w-lg mx-auto md:mx-0">
                      Point your camera at any object — food, crafts, tools, or
                      curiosities — and let AI instantly identify it, reveal its
                      uses, market price, and fascinating stories.
                    </p>

                    <div className="flex flex-wrap gap-3 mt-6 justify-center md:justify-start">
                      <span className="text-sm text-green-600">
                        📦 Products
                      </span>
                      <span className="text-sm text-green-600">🌿 Food</span>
                      <span className="text-sm text-green-600">🎨 Crafts</span>
                      <span className="text-sm text-green-600">
                        🏺 Artifacts
                      </span>
                    </div>

                    <div className="mt-6 inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-yellow-400 text-white px-6 py-3 rounded-full font-semibold group-hover:shadow-lg transition-all">
                      <span>Try Adey Lens Now</span>
                      <span className="group-hover:translate-x-1 transition-transform">
                        🔍
                      </span>
                    </div>
                  </div>

                  <div className="flex-shrink-0">
                    <div className="relative w-48 h-48 md:w-56 md:h-56">
                      <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-yellow-400 rounded-full blur-lg opacity-50 animate-pulse"></div>
                      {/* Scanner Image Circle Container */}
                      <div className="relative w-full h-full rounded-full overflow-hidden bg-white shadow-2xl flex items-center justify-center">
                        <div className="relative w-full h-full">
                          <Image
                            src={scannerImg}
                            alt="Adey Lens Scanner"
                            fill
                            className="object-contain p-3"
                            sizes="(max-width: 768px) 192px, 224px"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </main>

      {/* Featured Experience */}
      <div className="relative bg-gradient-to-br from-green-100 to-yellow-100 py-24 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-yellow-200 px-4 py-2 rounded-full mb-6">
                <span className="text-yellow-600">✨</span>
                <span className="text-sm font-medium text-green-800">
                  Ethiopian Tradition
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-green-700 mb-4">
                Experience the{" "}
                <span className="text-yellow-500">Coffee Ceremony</span>
              </h2>
              <p className="text-green-600 leading-relaxed mb-6">
                Discover the heart of Ethiopian hospitality through our
                traditional coffee ceremonies. Adey will guide you to authentic
                experiences that connect you with local culture.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  "Traditional preparation methods",
                  "Cultural significance stories",
                  "Local community experiences",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-green-200 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-600"></div>
                    </div>
                    <span className="text-green-700">{item}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/adeyai"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-yellow-400 text-white px-6 py-3 rounded-full font-semibold transition-all hover:shadow-md"
              >
                <span>Ask Adey About Culture</span>
                <span>→</span>
              </Link>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-green-300 to-yellow-300 rounded-3xl blur-2xl opacity-20"></div>
              <div className="relative bg-white rounded-3xl p-8 shadow-xl">
                <div className="text-center">
                  <div className="text-8xl mb-4">☕</div>
                  <div className="flex justify-center gap-2 mt-4">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="w-2 h-2 rounded-full bg-yellow-400"
                      ></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-12">
          <span className="text-green-500 font-semibold text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-green-700 mt-2">
            What Our Guests Say
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              name: "Sarah Johnson",
              country: "USA",
              text: "Adey made my first trip to Ethiopia completely stress-free. The local recommendations were perfect!",
              rating: 5,
            },
            {
              name: "Michael Chen",
              country: "Singapore",
              text: "Incredible service! From airport pickup to restaurant bookings, Adey handled everything seamlessly.",
              rating: 5,
            },
            {
              name: "Elena Rodriguez",
              country: "Spain",
              text: "The cultural insights and language tips were invaluable. Felt like having a local friend.",
              rating: 5,
            },
          ].map((testimonial, i) => (
            <div
              key={i}
              className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-2xl p-6 border border-green-200 hover:border-yellow-300 transition-all"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, j) => (
                  <span key={j} className="text-yellow-400">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-green-800 mb-4 italic">"{testimonial.text}"</p>
              <div>
                <p className="font-semibold text-green-800">
                  {testimonial.name}
                </p>
                <p className="text-sm text-green-600">{testimonial.country}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Premium CTA */}
      <section className="relative bg-gradient-to-r from-green-500 to-yellow-400 py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black/5"></div>
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute top-0 left-0 w-full h-full bg-repeat"
            style={{
              backgroundImage:
                "radial-gradient(circle at 2px 2px, white 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          ></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Ready for an Unforgettable Journey?
          </h2>
          <p className="text-green-50 text-lg mb-8 max-w-2xl mx-auto">
            Let Adey be your personal guide to the wonders of Ethiopia. Start
            chatting now and experience the magic of Kuriftu hospitality.
          </p>
          <Link
            href="/adeyai"
            className="inline-flex items-center gap-3 bg-white hover:bg-green-50 text-green-600 text-lg font-semibold px-10 py-5 rounded-full shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <span>Chat with Adey Now</span>
            <span className="text-xl">💬</span>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-800 text-green-200 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">🌼</span>
                <span className="font-bold text-xl text-white">Adey AI</span>
              </div>
              <p className="text-sm leading-relaxed text-green-300">
                Your intelligent travel companion for an unforgettable Ethiopian
                experience.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="#" className="hover:text-yellow-300 transition">
                    About Adey
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-yellow-300 transition">
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-yellow-300 transition">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Kuriftu Resorts</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="#" className="hover:text-yellow-300 transition">
                    Locations
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-yellow-300 transition">
                    Special Offers
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-yellow-300 transition">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Connect</h4>
              <div className="flex gap-3">
                {["📧", "📱", "💬", "📷"].map((icon, i) => (
                  <Link
                    key={i}
                    href="#"
                    className="w-10 h-10 bg-green-700 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors text-xl"
                  >
                    {icon}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-green-700 pt-8 text-center text-sm">
            <p>© 2026 Adey AI Concierge. Embracing Ethiopian Hospitality</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
