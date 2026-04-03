"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import Image from "next/image";

interface CulturalItem {
  id: number;
  name: string;
  description: string;
  price: number;
  imagePath: string;
  category: string;
  origin: string;
  inStock: boolean;
}

export default function AdeyMarket() {
  const [userCredits, setUserCredits] = useState(5000);
  const [cart, setCart] = useState<CulturalItem[]>([]);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [purchasedItem, setPurchasedItem] = useState<CulturalItem | null>(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  const generateOrderNumber = () => {
    const hex = Math.random().toString(16).substring(2, 10).toUpperCase();
    return `KUR-${hex}`;
  };

  const culturalItems: CulturalItem[] = [
    {
      id: 1,
      name: "Traditional Netela Scarf",
      description:
        "Handwoven Ethiopian cotton scarf with intricate tibeb patterns. Perfect for cultural ceremonies or as a beautiful souvenir.",
      price: 1000,
      imagePath: "/images/netela.jpg",
      category: "Textiles",
      origin: "Gondar Region",
      inStock: true,
    },
    {
      id: 2,
      name: "Ethiopian Coffee Set",
      description:
        "Complete coffee ceremony set including Jebena, cups, and incense burner. Perfect for experiencing Ethiopian hospitality at home.",
      price: 2500,
      imagePath: "/images/coffee-set.jpg",
      category: "Home & Kitchen",
      origin: "Bishoftu",
      inStock: true,
    },
    {
      id: 3,
      name: "Handwoven Scarf",
      description:
        "Lightweight cotton scarf with traditional Ethiopian patterns. Great for everyday wear or as a gift.",
      price: 500,
      imagePath: "/images/scarf.jpg",
      category: "Textiles",
      origin: "Addis Ababa",
      inStock: true,
    },
    {
      id: 4,
      name: "Traditional Jebena Pot",
      description:
        "Authentic clay coffee pot used in Ethiopian coffee ceremonies. Handmade by artisans using traditional methods.",
      price: 800,
      imagePath: "/images/jebena.jpg",
      category: "Home & Kitchen",
      origin: "Debre Zeyit",
      inStock: true,
    },
    {
      id: 5,
      name: "Ethiopian Honey Wine (Tej)",
      description:
        "Traditional Ethiopian honey wine aged to perfection. A sweet, golden beverage enjoyed during special celebrations.",
      price: 1200,
      imagePath: "/images/tej.jpg",
      category: "Food & Spices",
      origin: "Gondar Region",
      inStock: true,
    },
    {
      id: 6,
      name: "Wooden Mask",
      description:
        "Traditional Ethiopian ceremonial mask carved from sacred wood. Each piece is unique and hand-painted.",
      price: 1500,
      imagePath: "/images/mask.jpg",
      category: "Art & Sculpture",
      origin: "Jimma Region",
      inStock: true,
    },
    {
      id: 7,
      name: "Berbere Spice Set",
      description:
        "Authentic Ethiopian spice blend gift set including Berbere, Mitmita, and Korarima. Packaged in traditional clay pots.",
      price: 400,
      imagePath: "/images/berbere.jpg",
      category: "Food & Spices",
      origin: "Ethiopian Highlands",
      inStock: true,
    },
    {
      id: 8,
      name: "Handwoven Basket",
      description:
        "Colorful traditional basket made from natural fibers. Perfect for storage or as wall decor.",
      price: 350,
      imagePath: "/images/basket.jpg",
      category: "Home & Kitchen",
      origin: "Harar",
      inStock: true,
    },
  ];

  const categories = [
    "all",
    "Textiles",
    "Art & Sculpture",
    "Home & Kitchen",
    "Food & Spices",
  ];

  const filteredItems =
    activeCategory === "all"
      ? culturalItems
      : culturalItems.filter((item) => item.category === activeCategory);

  const addToCart = (item: CulturalItem) => {
    if (userCredits >= item.price) {
      setCart([...cart, item]);
      setUserCredits(userCredits - item.price);
      setPurchasedItem(item);
      setShowConfirmation(true);
      setTimeout(() => setShowConfirmation(false), 3000);
    }
  };

  const removeFromCart = (itemId: number) => {
    const removedItem = cart.find((item) => item.id === itemId);
    if (removedItem) {
      setCart(cart.filter((item) => item.id !== itemId));
      setUserCredits(userCredits + removedItem.price);
    }
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price, 0);
  };

  const handleCheckout = () => {
    if (cart.length > 0) {
      const newOrderNumber = generateOrderNumber();
      setOrderNumber(newOrderNumber);
      setShowCheckoutModal(true);
    }
  };

  const closeCheckoutModal = () => {
    setShowCheckoutModal(false);
    setCart([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-green-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-yellow-400 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white text-lg">🏪</span>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-green-700 to-yellow-600 bg-clip-text text-transparent">
                  Adey Market
                </h1>
                <p className="text-xs text-green-600">
                  Exchange credits for cultural treasures
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-r from-green-500 to-yellow-400 px-4 py-2 rounded-full shadow-md">
                <div className="flex items-center gap-2">
                  <span className="text-white text-sm">💰</span>
                  <span className="text-white font-bold">
                    {userCredits.toLocaleString()} Credits
                  </span>
                </div>
              </div>
              <Link
                href="/"
                className="text-green-600 hover:text-green-700 text-sm font-medium"
              >
                ← Back
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Success Notification */}
        {showConfirmation && purchasedItem && (
          <div className="fixed top-20 right-4 z-50 animate-slideIn">
            <div className="bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3">
              <span className="text-xl">✅</span>
              <div>
                <p className="font-semibold">Added to Cart!</p>
                <p className="text-sm">
                  {purchasedItem.name} - {purchasedItem.price} credits
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Items Grid */}
          <div className="lg:col-span-2">
            <div className="flex flex-wrap gap-2 mb-6">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCategory === category
                      ? "bg-gradient-to-r from-green-500 to-yellow-400 text-white shadow-md"
                      : "bg-white text-green-600 hover:bg-green-50 border border-green-200"
                  }`}
                >
                  {category === "all" ? "All Items" : category}
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl overflow-hidden border border-green-100 shadow-md hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="relative h-56 bg-gradient-to-br from-green-100 to-yellow-100 overflow-hidden">
                    {item.imagePath ? (
                      <div className="relative w-full h-full">
                        <Image
                          src={item.imagePath}
                          alt={item.name}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = "none";
                            const parent = target.parentElement;
                            if (parent) {
                              const fallback = document.createElement("div");
                              fallback.className =
                                "w-full h-full flex flex-col items-center justify-center";
                              fallback.innerHTML = `
                                <span class="text-6xl mb-2">${
                                  item.category === "Textiles"
                                    ? "🧣"
                                    : item.category === "Art & Sculpture"
                                      ? "🗿"
                                      : item.category === "Home & Kitchen"
                                        ? "🍶"
                                        : "🌶️"
                                }</span>
                                <p class="text-sm text-green-600">${item.name}</p>
                              `;
                              parent.appendChild(fallback);
                            }
                          }}
                        />
                      </div>
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center">
                        <span className="text-6xl mb-2">
                          {item.category === "Textiles" && "🧣"}
                          {item.category === "Art & Sculpture" && "🗿"}
                          {item.category === "Home & Kitchen" && "🍶"}
                          {item.category === "Food & Spices" && "🌶️"}
                        </span>
                        <p className="text-sm text-green-600">{item.name}</p>
                      </div>
                    )}
                  </div>

                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-bold text-green-800">
                          {item.name}
                        </h3>
                        <p className="text-xs text-green-500 mt-1">
                          {item.origin}
                        </p>
                      </div>
                      <div className="bg-yellow-100 px-2 py-1 rounded-lg">
                        <span className="text-xs font-bold text-yellow-700">
                          {item.price} credits
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-green-500">
                        {item.category}
                      </span>
                      <button
                        onClick={() => addToCart(item)}
                        disabled={userCredits < item.price}
                        className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                          userCredits >= item.price
                            ? "bg-gradient-to-r from-green-500 to-yellow-400 text-white hover:shadow-md"
                            : "bg-gray-200 text-gray-400 cursor-not-allowed"
                        }`}
                      >
                        {userCredits >= item.price
                          ? "Exchange Credits"
                          : "Insufficient Credits"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Shopping Cart Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-green-100 shadow-md sticky top-24">
              <div className="p-5 border-b border-green-100">
                <h3 className="text-lg font-bold text-green-800 flex items-center gap-2">
                  <span>🛒</span> Your Cart
                  {cart.length > 0 && (
                    <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                      {cart.length}
                    </span>
                  )}
                </h3>
              </div>

              {cart.length === 0 ? (
                <div className="p-8 text-center">
                  <div className="text-6xl mb-3">🛍️</div>
                  <p className="text-gray-500 text-sm">Your cart is empty</p>
                </div>
              ) : (
                <>
                  <div className="max-h-96 overflow-y-auto p-4 space-y-3">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-2 bg-green-50 rounded-lg"
                      >
                        <div className="flex-1">
                          <p className="font-semibold text-green-800 text-sm">
                            {item.name}
                          </p>
                          <p className="text-xs text-green-600">
                            {item.price} credits
                          </p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 hover:text-red-600 text-sm"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="p-5 border-t border-green-100">
                    <div className="flex justify-between mb-4">
                      <span className="font-semibold text-green-800">
                        Total:
                      </span>
                      <span className="font-bold text-green-700">
                        {getTotalPrice().toLocaleString()} credits
                      </span>
                    </div>
                    <button
                      onClick={handleCheckout}
                      className="w-full py-2 bg-gradient-to-r from-green-600 to-yellow-500 text-white rounded-lg font-semibold text-sm hover:shadow-lg transition-all"
                    >
                      Checkout
                    </button>
                  </div>
                </>
              )}
            </div>

            <div className="mt-6 bg-gradient-to-br from-green-50 to-yellow-50 rounded-xl p-5 border border-green-100">
              <h4 className="font-semibold text-green-800 mb-3 flex items-center gap-2">
                <span>✨</span> How to Earn Credits
              </h4>
              <ul className="space-y-2 text-sm text-green-700">
                <li className="flex items-center gap-2">
                  <span>🎮</span> Play Resort Games - Earn up to 500 credits
                </li>
                <li className="flex items-center gap-2">
                  <span>🔍</span> Use Adey Lens - Earn 100 credits per scan
                </li>
                <li className="flex items-center gap-2">
                  <span>📝</span> Write Resort Reviews - Earn 200 credits
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-gradient-to-r from-green-50 to-yellow-50 rounded-2xl p-6 border border-green-200">
          <div className="text-center">
            <h3 className="text-lg font-bold text-green-800 mb-2">
              ✨ Featured Collection ✨
            </h3>
            <div className="flex justify-center gap-6 text-center">
              <div>
                <div className="text-3xl mb-1">🧣</div>
                <p className="text-xs text-green-700">Textiles</p>
              </div>
              <div>
                <div className="text-3xl mb-1">🗿</div>
                <p className="text-xs text-green-700">Art</p>
              </div>
              <div>
                <div className="text-3xl mb-1">🍶</div>
                <p className="text-xs text-green-700">Coffee</p>
              </div>
              <div>
                <div className="text-3xl mb-1">🍯</div>
                <p className="text-xs text-green-700">Honey Wine</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {showCheckoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={closeCheckoutModal}
          ></div>

          <div className="relative bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl animate-fadeInUp">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-yellow-400 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
                <span className="text-3xl">✓</span>
              </div>

              <h3 className="text-xl font-bold text-green-800 mb-1">
                Order Confirmed!
              </h3>

              <div className="bg-green-50 rounded-lg p-3 mb-3">
                <p className="text-xs text-green-600 font-medium">
                  Order Number
                </p>
                <p className="text-base font-mono font-bold text-green-800 tracking-wider">
                  {orderNumber}
                </p>
              </div>

              <div className="text-left text-xs text-green-600 mb-3">
                <p>📍 Pickup: Kuriftu Rewards Center</p>
                <p>⏰ Hours: 9:00 AM - 8:00 PM</p>
              </div>

              <div className="bg-yellow-50 rounded-lg p-2 mb-3">
                <p className="text-[10px] text-yellow-700 text-center">
                  🔒 Please do not share this order number
                </p>
              </div>

              <button
                onClick={closeCheckoutModal}
                className="w-full py-2 bg-gradient-to-r from-green-600 to-yellow-500 text-white rounded-lg font-semibold text-sm hover:shadow-lg transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="bg-green-800 text-green-200 mt-16 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm">
            Adey Market • Exchange Credits for Cultural Heritage
          </p>
          <p className="text-xs mt-2 text-green-300">
            Pickup at Kuriftu Rewards Center
          </p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .animate-slideIn {
          animation: slideIn 0.3s ease-out;
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.3s ease-out;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}
