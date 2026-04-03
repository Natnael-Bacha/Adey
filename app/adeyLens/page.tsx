"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";

interface ScanResult {
  name: string;
  category: string;
  description: string;
  keyFeatures: string[];
  confidence: number;
  funFact: string;
  priceRange?: {
    min: number;
    max: number;
    currency: string;
    quality: string;
  };
}

const mockItems = [
  {
    result: {
      name: "Traditional Ethiopian Netela",
      category: "Textiles / Cultural Attire",
      description:
        "A handwoven cotton scarf traditionally worn by Ethiopians during cultural ceremonies, religious events, and formal occasions. The Netela features intricate woven patterns along the borders, with each region having its unique design style.",
      keyFeatures: [
        "Handwoven from 100% Ethiopian cotton",
        "Distinctive colored borders (tibeb)",
        "Lightweight and breathable fabric",
        "Often features traditional patterns passed down through generations",
      ],
      confidence: 97,
      funFact:
        "The patterns on a Netela aren't just decorative - they often tell stories! Different regions have signature designs that can identify where the weaver is from, and some patterns are reserved for specific ceremonies like weddings or religious holidays.",
      priceRange: {
        min: 1500,
        max: 2500,
        currency: "ETB",
        quality: "Standard to Premium (depends on intricacy and region)",
      },
    },
  },
];

export default function AdeyLens() {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [scanMessage, setScanMessage] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scanIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  useEffect(() => {
    if (scanning && cameraStream && videoRef.current) {
      videoRef.current.srcObject = cameraStream;
      videoRef.current.onloadedmetadata = () => {
        videoRef.current?.play();
        setScanMessage("🔍 Target locked. Hold steady...");
        startScanningAnimation();
      };
    }
  }, [scanning, cameraStream]);

  const stopCamera = () => {
    if (scanIntervalRef.current) {
      clearInterval(scanIntervalRef.current);
    }
    if (cameraStream) {
      cameraStream.getTracks().forEach((track) => track.stop());
      setCameraStream(null);
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      setCameraStream(stream);
      setScanning(true);
    } catch (err) {
      console.error("Camera error:", err);
      setScanMessage(
        "❌ Camera access denied. Please allow permissions to use AdeyLens.",
      );
    }
  };

  const startScanningAnimation = () => {
    setScanProgress(0);
    if (scanIntervalRef.current) clearInterval(scanIntervalRef.current);

    scanIntervalRef.current = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(scanIntervalRef.current!);
          captureAndAnalyze();
          return 100;
        }
        return prev + 0.7;
      });
    }, 30);
  };

  const captureAndAnalyze = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext("2d");
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(
          videoRef.current,
          0,
          0,
          canvasRef.current.width,
          canvasRef.current.height,
        );
        simulateAnalysis();
      }
    }
  };

  const simulateAnalysis = () => {
    setAnalyzing(true);
    setScanMessage("🤖 Extracting geometric features...");

    let step = 0;
    const aiMessages = [
      "🌐 Cross-referencing Ethiopian textile database...",
      "🧠 Analyzing weaving patterns and motifs...",
      "⚡ Identifying traditional tibeb designs...",
      "💰 Calculating market price estimates...",
      "✨ Finalizing cultural significance score...",
    ];

    const messageInterval = setInterval(() => {
      if (step < aiMessages.length) {
        setScanMessage(aiMessages[step]);
        step++;
      }
    }, 1200);

    setTimeout(() => {
      clearInterval(messageInterval);

      setResult(mockItems[0].result);
      setAnalyzing(false);
      setScanning(false);
      setScanMessage("✅ Subject identified: Ethiopian Netela!");
      stopCamera();

      if (scanIntervalRef.current) clearInterval(scanIntervalRef.current);
    }, 5000);
  };

  const resetScan = () => {
    stopCamera();
    setResult(null);
    setScanMessage("");
    setScanning(false);
    setAnalyzing(false);
    setScanProgress(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-green-200">
        <div className="max-w-2xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-yellow-400 rounded-xl flex items-center justify-center shadow-lg shadow-green-200">
                <span className="text-white text-lg">🌼</span>
              </div>
              <div>
                <h1 className="text-lg font-black text-gray-800 tracking-tight">
                  AdeyLens <span className="text-green-600">AI</span>
                </h1>
                <p className="text-[10px] font-medium tracking-widest uppercase text-yellow-500">
                  Price & Culture Guide
                </p>
              </div>
            </div>
            <Link
              href="/"
              className="text-gray-500 hover:text-green-600 text-xs font-medium transition-colors"
            >
              ← Exit
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-6">
        {!result && !scanning && !analyzing && (
          <div className="bg-gradient-to-r from-green-600 via-green-500 to-yellow-500 rounded-2xl p-5 mb-8 text-white shadow-lg shadow-green-200/50">
            <div className="flex items-center gap-4">
              <div className="text-4xl animate-pulse">💰</div>
              <div>
                <h2 className="text-lg font-bold">
                  Discover & Price Ethiopian Treasures
                </h2>
                <p className="text-xs text-green-50 mt-1 leading-relaxed">
                  Point your camera at traditional Ethiopian items to uncover
                  their cultural significance, history, and tourist price
                  ranges.
                </p>
              </div>
            </div>
          </div>
        )}

        {!result && !analyzing && !scanning && (
          <div className="flex flex-col items-center justify-center py-10">
            <button onClick={startCamera} className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-yellow-400 rounded-full blur-2xl opacity-40 group-hover:opacity-80 transition duration-500"></div>
              <div className="relative bg-white border border-green-100 rounded-full p-10 shadow-2xl group-hover:scale-[1.02] transition-transform duration-300">
                <span className="text-6xl block group-hover:scale-110 transition-transform duration-500">
                  📷
                </span>
              </div>
            </button>
            <h3 className="text-xl font-bold text-gray-800 mt-8">
              Scan Ethiopian Treasures
            </h3>
            <p className="text-sm text-gray-500 text-center mt-2 max-w-xs">
              Tap to activate AdeyLens and discover the stories and prices
              behind Ethiopia's cultural heritage.
            </p>
          </div>
        )}

        {scanning && !analyzing && !result && (
          <div className="space-y-4 animate-fadeIn">
            <div className="relative bg-black rounded-2xl overflow-hidden border border-green-500/30 shadow-2xl shadow-green-500/20">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full aspect-[4/5] sm:aspect-video object-cover opacity-90"
              />
              <canvas ref={canvasRef} className="hidden" />

              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-8 left-8 w-12 h-12 border-t-4 border-l-4 border-yellow-400 rounded-tl-xl"></div>
                <div className="absolute top-8 right-8 w-12 h-12 border-t-4 border-r-4 border-yellow-400 rounded-tr-xl"></div>
                <div className="absolute bottom-8 left-8 w-12 h-12 border-b-4 border-l-4 border-yellow-400 rounded-bl-xl"></div>
                <div className="absolute bottom-8 right-8 w-12 h-12 border-b-4 border-r-4 border-yellow-400 rounded-br-xl"></div>

                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full animate-ping"></div>
                </div>

                <div
                  className="absolute left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-90"
                  style={{
                    top: `${scanProgress}%`,
                    transition: "top 0.03s linear",
                    boxShadow: "0 0 20px #facc15",
                  }}
                ></div>

                <div className="absolute inset-0 bg-green-900/20 mix-blend-overlay"></div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 border border-green-200 shadow-sm">
              <div className="flex items-center justify-center gap-3 mb-3">
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-yellow-500"></span>
                </div>
                <p className="text-sm font-semibold text-green-900 tracking-wide">
                  {scanMessage}
                </p>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-green-500 via-yellow-400 to-yellow-300 h-2 rounded-full transition-all duration-100 relative"
                  style={{ width: `${scanProgress}%` }}
                >
                  <div className="absolute top-0 right-0 bottom-0 w-4 bg-white/40 blur-[2px] animate-[shimmer_1s_infinite]"></div>
                </div>
              </div>
            </div>

            <button
              onClick={resetScan}
              className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-xl font-semibold text-sm transition-colors"
            >
              Abort Scan
            </button>
          </div>
        )}

        {analyzing && (
          <div className="bg-white rounded-2xl p-10 border border-green-200 shadow-xl text-center relative overflow-hidden animate-fadeIn">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-green-400/20 to-yellow-400/20 rounded-full blur-3xl animate-[spin_3s_linear_infinite]"></div>

            <div className="relative w-32 h-32 mx-auto mb-6">
              <div className="absolute inset-0 border-4 border-gray-100 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-green-500 rounded-full border-t-transparent animate-spin"></div>
              <div className="absolute inset-2 border-4 border-yellow-400 rounded-full border-b-transparent animate-[spin_1.5s_linear_infinite_reverse]"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl animate-pulse">💰</span>
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2 relative">
              Analyzing Cultural Artifact...
            </h3>
            <p className="text-sm text-green-600 font-medium h-6 relative">
              {scanMessage}
            </p>
          </div>
        )}

        {result && !analyzing && (
          <div className="space-y-4 animate-fadeIn">
            <div className="bg-white rounded-2xl overflow-hidden border border-green-200 shadow-xl">
              <div className="bg-gradient-to-r from-green-900 to-green-800 p-5 text-white flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="px-2 py-0.5 bg-yellow-500/20 border border-yellow-400/30 rounded text-[10px] font-bold tracking-widest text-yellow-300 uppercase">
                      Cultural Heritage
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold leading-tight">
                    {result.name}
                  </h2>
                  <p className="text-green-200 text-sm mt-1">
                    {result.category}
                  </p>
                </div>
                <div className="flex flex-col items-end">
                  <div className="bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 px-3 py-2 rounded-lg text-sm font-bold flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse"></div>
                    {result.confidence}%
                  </div>
                  <span className="text-[9px] text-green-300 mt-1 uppercase tracking-wider">
                    Confidence
                  </span>
                </div>
              </div>

              <div className="p-5">
                <div className="mb-5">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                    Cultural Analysis
                  </h3>
                  <p className="text-gray-700 leading-relaxed text-sm">
                    {result.description}
                  </p>
                </div>

                {result.priceRange && (
                  <div className="mb-5 bg-gradient-to-r from-green-50 to-yellow-50 rounded-xl p-4 border border-green-200">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg">💰</span>
                      <h3 className="text-xs font-bold text-green-800 uppercase tracking-wider">
                        Tourist Price Range
                      </h3>
                    </div>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-2xl font-bold text-green-700">
                        {result.priceRange.min.toLocaleString()} -{" "}
                        {result.priceRange.max.toLocaleString()}{" "}
                        {result.priceRange.currency}
                      </span>
                    </div>
                    <p className="text-xs text-green-600 mt-1">
                      {result.priceRange.quality}
                    </p>
                    <div className="mt-3 pt-2 border-t border-green-200">
                      <p className="text-[11px] text-green-500">
                        💡 <span className="font-medium">Tourist Tip:</span>{" "}
                        Prices vary based on intricacy of patterns, quality of
                        cotton, and region of origin. Bargaining is common in
                        markets, but fixed prices apply at government-run shops.
                      </p>
                    </div>
                  </div>
                )}

                <div className="mb-5 bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                    Key Identifying Features
                  </h3>
                  <ul className="space-y-2">
                    {result.keyFeatures.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm text-gray-700"
                      >
                        <span className="text-green-500 font-bold mt-0.5">
                          •
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-xl p-4 border border-green-100 mb-4">
                  <div className="flex gap-3">
                    <span className="text-2xl drop-shadow-sm">💡</span>
                    <div>
                      <h3 className="text-xs font-bold text-green-800 uppercase tracking-wider mb-1">
                        Did you know?
                      </h3>
                      <p className="text-sm text-green-900/80 leading-relaxed">
                        {result.funFact}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-green-100/30 rounded-xl p-3 border border-green-200">
                  <div className="flex items-center gap-2">
                    <span className="text-green-600">🇪🇹</span>
                    <p className="text-xs text-green-700">
                      The Netela is an essential part of Ethiopian identity,
                      worn during Meskel, Timkat, and other significant cultural
                      celebrations. A perfect souvenir to bring home!
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={resetScan}
              className="w-full py-4 bg-gradient-to-r from-green-600 to-yellow-500 hover:from-green-700 hover:to-yellow-600 text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-green-200 flex items-center justify-center gap-2 group"
            >
              <span className="group-hover:-rotate-90 transition-transform duration-300">
                ⟳
              </span>
              Scan Another Artifact
            </button>
          </div>
        )}
      </main>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
}
