"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Dining() {
  const [selectedDish, setSelectedDish] = useState("doro-wat");

  const dishes = [
    {
      id: "doro-wat",
      name: "Doro Wat",
      description: "Spicy Chicken Stew",
      ingredients:
        "Chicken, red onions, Berbere spice blend, Niter Kibbeh, garlic, ginger, hard-boiled eggs",
      spiceLevel: 8,
      healthWarning:
        "High in saturated fat and sodium due to heavy use of Niter Kibbeh and intensive reduction process.",
      imagePath: "/images/dorowat.webp",
    },
    {
      id: "kitfo",
      name: "Kitfo",
      description: "Minced Beef",
      ingredients:
        "Finely chopped lean beef, Mitmita spice, Niter Kibbeh, Korarima (Ethiopian cardamom), served with Ayib cheese and Gomen",
      spiceLevel: 9,
      healthWarning:
        "Consuming raw or undercooked meat carries risk of foodborne illnesses. Highly calorific and rich in saturated fats.",
      imagePath: "/images/kitfo.jpg",
    },
    {
      id: "shiro-wat",
      name: "Shiro Wat",
      description: "Chickpea Stew",
      ingredients:
        "Shiro powder (roasted chickpeas), onions, garlic, ginger, tomatoes, oil or Niter Kibbeh",
      spiceLevel: 5,
      healthWarning:
        "Generally healthy, but heavy base of onions and spices can trigger acid reflux in sensitive individuals.",
      imagePath: "/images/shiro.jpg",
    },
    {
      id: "tibs",
      name: "Tibs",
      description: "Sautéed Meat",
      ingredients:
        "Cubed beef, lamb, or goat, onions, tomatoes, fresh jalapeños, rosemary, Niter Kibbeh",
      spiceLevel: 4,
      healthWarning:
        "Can be greasy depending on oil usage. Frequent consumption of fatty red meat linked to elevated cholesterol.",
      imagePath: "/images/tibs.jpg",
    },
    {
      id: "misir-wat",
      name: "Misir Wat",
      description: "Spicy Red Lentil Stew",
      ingredients:
        "Split red lentils, red onions, garlic, ginger, Berbere spice, oil or Niter Kibbeh",
      spiceLevel: 7,
      healthWarning:
        "Heavy use of Berbere can cause stomach irritation or gastrointestinal discomfort for those not used to spicy foods.",
      imagePath: "/images/misrwat.jpg",
    },
  ];

  const getSpiceLevelColor = (level: number) => {
    if (level <= 4) return "text-green-600";
    if (level <= 7) return "text-yellow-600";
    return "text-red-600";
  };

  const getSpiceLevelText = (level: number) => {
    if (level <= 4) return "Mild";
    if (level <= 7) return "Medium";
    return "Hot";
  };

  const selectedDishData = dishes.find((dish) => dish.id === selectedDish);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-green-100">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-lg font-bold">D</span>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-green-800">
                  Dining Guide
                </h1>
                <p className="text-xs text-green-500">
                  Ethiopian cuisine & restaurant recommendations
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
            Ethiopian Culinary Experience
          </h2>
          <p className="text-green-700 leading-relaxed">
            Discover the rich flavors of Ethiopian cuisine, known for its
            complex spice blends, communal dining traditions, and unique eating
            style using injera. From fiery stews to savory sautéed meats, each
            dish tells a story of Ethiopia's diverse culinary heritage.
          </p>
        </div>

        {/* Injera Feature Section */}
        <div className="mb-8 border border-green-100 rounded-xl overflow-hidden">
          <div className="bg-green-50 px-6 py-4 border-b border-green-100">
            <h3 className="text-xl font-semibold text-green-800">
              The Heart of Ethiopian Cuisine: Injera
            </h3>
            <p className="text-sm text-green-600 mt-1">
              The edible tablecloth that makes every meal special
            </p>
          </div>
          <div className="flex flex-col md:flex-row">
            <div className="md:w-1/2 relative h-64 md:h-auto bg-gradient-to-br from-green-100 to-green-200">
              <Image
                src="/images/injera.jpg"
                alt="Traditional Ethiopian Injera flatbread"
                fill
                className="object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = "none";
                  const parent = target.parentElement;
                  if (parent) {
                    const fallback = document.createElement("div");
                    fallback.className =
                      "w-full h-full flex items-center justify-center bg-gradient-to-br from-green-200 to-green-300";
                    fallback.innerHTML = `<span class="text-6xl">🫓</span>`;
                    parent.appendChild(fallback);
                  }
                }}
              />
            </div>
            <div className="md:w-1/2 p-6 md:p-8">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <h4 className="text-lg font-bold text-green-800">
                    What is Injera?
                  </h4>
                </div>
                <p className="text-green-700 leading-relaxed">
                  Think of Injera as the{" "}
                  <span className="font-semibold">"edible tablecloth"</span> and
                  the ultimate heart of every Ethiopian meal. It is a large,
                  sourdough flatbread with a unique, spongy texture and a
                  slightly tangy taste, almost like a very thin, bubbly pancake.
                  It's traditionally made from{" "}
                  <span className="font-semibold">Teff</span>, a tiny, ancient
                  grain that is naturally gluten-free and incredibly
                  nutrient-dense.
                </p>
                <div className="bg-green-50 rounded-lg p-4">
                  <h5 className="font-semibold text-green-800 mb-2">
                    How to Eat with Injera
                  </h5>
                  <p className="text-green-700 text-sm">
                    When you sit down to eat, you won't see much silverware.
                    Instead, your stews and salads are served directly on top of
                    a massive piece of Injera. To eat, you simply tear off a
                    small piece with your right hand, use it to scoop up a
                    mouthful of food, and enjoy the whole thing together. It's
                    designed to soak up all those rich, spicy sauces, and by the
                    time you get to the bottom layer, it has absorbed all the
                    flavors of the meal—many locals consider that{" "}
                    <span className="font-semibold">
                      "soaked" bottom layer the best part!
                    </span>
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="border border-green-100 rounded-lg p-2 text-center">
                    <p className="text-green-800 font-medium">
                      Naturally Gluten-Free
                    </p>
                    <p className="text-green-600 text-xs">
                      Made from Teff grain
                    </p>
                  </div>
                  <div className="border border-green-100 rounded-lg p-2 text-center">
                    <p className="text-green-800 font-medium">Slightly Tangy</p>
                    <p className="text-green-600 text-xs">
                      From natural fermentation
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dishes Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {dishes.map((dish) => (
            <button
              key={dish.id}
              onClick={() => setSelectedDish(dish.id)}
              className={`text-left border rounded-xl overflow-hidden transition-all duration-200 ${
                selectedDish === dish.id
                  ? "border-green-500 shadow-md"
                  : "border-green-100 hover:border-green-300"
              }`}
            >
              <div className="relative h-48 bg-green-100">
                <Image
                  src={dish.imagePath}
                  alt={dish.name}
                  fill
                  className="object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = "none";
                    const parent = target.parentElement;
                    if (parent) {
                      const fallback = document.createElement("div");
                      fallback.className =
                        "w-full h-full flex items-center justify-center bg-gradient-to-br from-green-200 to-green-300";
                      fallback.innerHTML = `<span class="text-4xl">${
                        dish.id === "doro-wat"
                          ? "🍗"
                          : dish.id === "kitfo"
                            ? "🥩"
                            : dish.id === "shiro-wat"
                              ? "🥣"
                              : dish.id === "tibs"
                                ? "🍖"
                                : "🫘"
                      }</span>`;
                      parent.appendChild(fallback);
                    }
                  }}
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-green-800">{dish.name}</h3>
                <p className="text-sm text-green-600 mt-1">
                  {dish.description}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs text-green-500">Spice Level:</span>
                  <span
                    className={`text-sm font-medium ${getSpiceLevelColor(dish.spiceLevel)}`}
                  >
                    {getSpiceLevelText(dish.spiceLevel)} ({dish.spiceLevel}/10)
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Selected Dish Details */}
        {selectedDishData && (
          <div className="border border-green-100 rounded-xl overflow-hidden mb-8">
            <div className="bg-green-50 px-6 py-4 border-b border-green-100">
              <h3 className="text-xl font-semibold text-green-800">
                {selectedDishData.name}
              </h3>
              <p className="text-green-600 text-sm mt-1">
                {selectedDishData.description}
              </p>
            </div>

            <div className="p-6 md:p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-5">
                  <div>
                    <h4 className="font-semibold text-green-800 mb-2">
                      Ingredients
                    </h4>
                    <p className="text-green-700 text-sm leading-relaxed">
                      {selectedDishData.ingredients}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-green-800 mb-2">
                      Spice Level
                    </h4>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-green-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            selectedDishData.spiceLevel <= 4
                              ? "bg-green-500"
                              : selectedDishData.spiceLevel <= 7
                                ? "bg-yellow-500"
                                : "bg-red-500"
                          }`}
                          style={{
                            width: `${(selectedDishData.spiceLevel / 10) * 100}%`,
                          }}
                        />
                      </div>
                      <span
                        className={`text-sm font-medium ${getSpiceLevelColor(selectedDishData.spiceLevel)}`}
                      >
                        {getSpiceLevelText(selectedDishData.spiceLevel)} (
                        {selectedDishData.spiceLevel}/10)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded">
                  <h4 className="font-semibold text-red-800 mb-2">
                    Health Note
                  </h4>
                  <p className="text-red-700 text-sm">
                    {selectedDishData.healthWarning}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Dining Tips */}
        <div className="border border-green-100 rounded-xl p-6 md:p-8 mb-8">
          <h3 className="text-xl font-semibold text-green-800 mb-4">
            Ethiopian Dining Etiquette
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="border border-green-100 rounded-lg p-4">
              <h4 className="font-semibold text-green-800 mb-2">
                Eating with Hands
              </h4>
              <p className="text-green-600 text-sm">
                Ethiopian cuisine is traditionally eaten with your right hand.
                Use injera to scoop up stews and vegetables.
              </p>
            </div>
            <div className="border border-green-100 rounded-lg p-4">
              <h4 className="font-semibold text-green-800 mb-2">Injera</h4>
              <p className="text-green-600 text-sm">
                The sourdough flatbread serves as both plate and utensil. Tear
                off pieces to pick up wat and tibs.
              </p>
            </div>
            <div className="border border-green-100 rounded-lg p-4">
              <h4 className="font-semibold text-green-800 mb-2">
                Communal Dining
              </h4>
              <p className="text-green-600 text-sm">
                Dishes are shared from a central platter. Try a bit of
                everything for the full experience.
              </p>
            </div>
          </div>
        </div>

        {/* Restaurant Recommendations */}
        <div className="border border-green-100 rounded-xl p-6 md:p-8">
          <h3 className="text-xl font-semibold text-green-800 mb-4">
            Where to Dine at Kuriftu
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border border-green-100 rounded-lg p-4">
              <h4 className="font-semibold text-green-800 mb-2">
                Traditional Restaurant
              </h4>
              <p className="text-green-600 text-sm">
                Experience authentic Ethiopian cuisine with live cultural music
                and traditional coffee ceremonies.
              </p>
              <p className="text-green-500 text-xs mt-2">
                Open daily: 11:00 AM - 10:00 PM
              </p>
            </div>
            <div className="border border-green-100 rounded-lg p-4">
              <h4 className="font-semibold text-green-800 mb-2">
                Lake View Terrace
              </h4>
              <p className="text-green-600 text-sm">
                Enjoy international and Ethiopian fusion dishes with stunning
                views of the lake.
              </p>
              <p className="text-green-500 text-xs mt-2">
                Open daily: 6:30 AM - 11:00 PM
              </p>
            </div>
          </div>
        </div>

        {/* Quick Tips */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border border-green-100 rounded-lg p-4">
            <h4 className="font-semibold text-green-800 mb-1">
              Ask for Spice Level
            </h4>
            <p className="text-green-600 text-sm">
              If you prefer milder food, ask your server to adjust the spice
              level.
            </p>
          </div>
          <div className="border border-green-100 rounded-lg p-4">
            <h4 className="font-semibold text-green-800 mb-1">
              Try the Coffee
            </h4>
            <p className="text-green-600 text-sm">
              Ethiopian coffee is world-famous. Don't miss the traditional
              coffee ceremony.
            </p>
          </div>
          <div className="border border-green-100 rounded-lg p-4">
            <h4 className="font-semibold text-green-800 mb-1">
              Vegetarian Options
            </h4>
            <p className="text-green-600 text-sm">
              Ethiopian cuisine offers many delicious vegetarian and vegan
              dishes.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-green-50 text-green-600 mt-12 py-8 border-t border-green-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm">
            Kuriftu Resorts • Ethiopian Culinary Experience
          </p>
          <p className="text-xs mt-2 text-green-500">
            Adey AI Concierge • Your Travel Companion
          </p>
        </div>
      </footer>
    </div>
  );
}
