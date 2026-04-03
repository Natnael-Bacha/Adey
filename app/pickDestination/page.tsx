"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import confetti from "canvas-confetti";

interface Player {
  id: number;
  name: string;
  resort: string;
  number: number | null;
  isActive: boolean;
  hasPicked: boolean;
}

const resorts = [
  {
    id: "bishoftu",
    name: "Kuriftu Resort Bishoftu",
    shortName: "Bishoftu",
    location: "Debre Zeyit",
    feature: "Lake views & spa",
    image: "🌊",
  },
  {
    id: "lake-tana",
    name: "Kuriftu Resort Lake Tana",
    shortName: "Lake Tana",
    location: "Bahir Dar",
    feature: "Monastery tours & boat rides",
    image: "⛵",
  },
  {
    id: "african-village",
    name: "Kuriftu African Village",
    shortName: "African Village",
    location: "Gefersa",
    feature: "Cultural experience",
    image: "🎭",
  },
  {
    id: "lake-ziway",
    name: "Kuriftu Resort Lake Ziway",
    shortName: "Lake Ziway",
    location: "Ziway",
    feature: "Bird watching & fishing",
    image: "🐦",
  },
  {
    id: "addis-ababa",
    name: "Kuriftu Addis Ababa",
    shortName: "Addis Ababa",
    location: "Addis Ababa",
    feature: "City convenience & luxury",
    image: "🏙️",
  },
  {
    id: "wine-house",
    name: "Kuriftu Wine House",
    shortName: "Wine House",
    location: "Addis Ababa",
    feature: "Wine tasting & fine dining",
    image: "🍷",
  },
];

export default function ResortRoulette() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [gamePhase, setGamePhase] = useState<
    "setup" | "destination" | "picking" | "winner"
  >("setup");
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [availableNumbers, setAvailableNumbers] = useState<number[]>([
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
  ]);
  const [winningNumber, setWinningNumber] = useState<number | null>(null);
  const [winner, setWinner] = useState<Player | null>(null);
  const [showAnimation, setShowAnimation] = useState(false);
  const [message, setMessage] = useState("");
  const [playerCount, setPlayerCount] = useState(2);

  useEffect(() => {
    const newPlayers: Player[] = [];
    for (let i = 1; i <= playerCount; i++) {
      newPlayers.push({
        id: i,
        name: `Player ${i}`,
        resort: "",
        number: null,
        isActive: false,
        hasPicked: false,
      });
    }
    setPlayers(newPlayers);
    setGamePhase("setup");
    setWinner(null);
    setWinningNumber(null);
    setCurrentPlayerIndex(0);
    setAvailableNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    setShowAnimation(false);
    setMessage("");
  }, [playerCount]);

  const triggerConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#2e7d32", "#f9a825", "#ffffff"],
    });
  };

  const updatePlayerName = (id: number, name: string) => {
    setPlayers(
      players.map((p) => (p.id === id ? { ...p, name: name || `P${id}` } : p)),
    );
  };

  const updatePlayerResort = (id: number, resort: string) => {
    setPlayers(players.map((p) => (p.id === id ? { ...p, resort } : p)));
  };

  const startDestinationPhase = () => {
    const allHaveResorts = players.every((p) => p.resort);
    if (!allHaveResorts) {
      setMessage("All players must choose a destination!");
      setTimeout(() => setMessage(""), 2000);
      return;
    }
    setGamePhase("destination");
  };

  const startPickingPhase = () => {
    const randomNum = Math.floor(Math.random() * 10) + 1;
    setWinningNumber(randomNum);
    setGamePhase("picking");
    setCurrentPlayerIndex(0);
    setPlayers(
      players.map((p, idx) => ({
        ...p,
        isActive: idx === 0,
        hasPicked: false,
        number: null,
      })),
    );
    setAvailableNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    setMessage(`🎲 Hidden number 1-10. Take turns guessing! 🎲`);
    setTimeout(() => setMessage(""), 3000);
  };

  const pickNumber = (number: number) => {
    const currentPlayer = players[currentPlayerIndex];

    if (currentPlayer.hasPicked) {
      setMessage(`${currentPlayer.name} already picked!`);
      setTimeout(() => setMessage(""), 1500);
      return;
    }

    if (!availableNumbers.includes(number)) {
      setMessage(`Number ${number} taken!`);
      setTimeout(() => setMessage(""), 1500);
      return;
    }

    setAvailableNumbers(availableNumbers.filter((n) => n !== number));

    const updatedPlayers = [...players];
    updatedPlayers[currentPlayerIndex] = {
      ...currentPlayer,
      number,
      hasPicked: true,
      isActive: false,
    };
    setPlayers(updatedPlayers);

    if (number === winningNumber) {
      setWinner(currentPlayer);
      setGamePhase("winner");
      setShowAnimation(true);
      triggerConfetti();
      setMessage(`🎉 ${currentPlayer.name} WINS! 🎉`);
      return;
    }

    setMessage(`${currentPlayer.name} picked ${number} ❌`);
    setTimeout(() => setMessage(""), 1500);

    const nextPlayerIndex = (currentPlayerIndex + 1) % players.length;
    const allHavePicked = updatedPlayers.every((p) => p.hasPicked);

    if (allHavePicked) {
      setMessage(`😅 No one found ${winningNumber}! Restarting...`);
      setTimeout(() => {
        resetGame();
      }, 2500);
      return;
    }

    setCurrentPlayerIndex(nextPlayerIndex);
    setPlayers(
      players.map((p, idx) => ({
        ...p,
        isActive: idx === nextPlayerIndex,
      })),
    );
  };

  const resetGame = () => {
    const resetPlayers = players.map((p) => ({
      ...p,
      resort: "",
      number: null,
      isActive: false,
      hasPicked: false,
    }));
    setPlayers(resetPlayers);
    setGamePhase("setup");
    setCurrentPlayerIndex(0);
    setAvailableNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    setWinningNumber(null);
    setWinner(null);
    setShowAnimation(false);
    setMessage("");
  };

  const playAgain = () => {
    resetGame();
  };

  const addPlayer = () => {
    if (playerCount < 5) setPlayerCount(playerCount + 1);
  };

  const removePlayer = () => {
    if (playerCount > 2) setPlayerCount(playerCount - 1);
  };

  const getResortDisplayName = (resortName: string) => {
    const resort = resorts.find((r) => r.name === resortName);
    return resort ? `${resort.image} ${resort.name}` : resortName;
  };

  const getResortShortName = (resortName: string) => {
    const resort = resorts.find((r) => r.name === resortName);
    return resort ? resort.shortName : resortName;
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Compact Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-green-100">
        <div className="max-w-lg mx-auto px-3 py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm">🎲</span>
              </div>
              <h1 className="text-base font-semibold text-green-800">
                Resort Roulette
              </h1>
            </div>
            <Link
              href="/"
              className="text-green-600 hover:text-green-700 text-xs"
            >
              ← Back
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-lg mx-auto w-full px-3 py-3">
        {/* Compact Hero */}
        <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-2 mb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xl">🎲</span>
              <p className="text-xs text-green-700">
                Pick resort, guess number, win!
              </p>
            </div>
            {gamePhase === "picking" && (
              <div className="text-right">
                <p className="text-xs font-bold text-green-700">
                  🎯 {players[currentPlayerIndex]?.name}
                </p>
                <p className="text-[10px] text-green-500">
                  {players.filter((p) => p.hasPicked).length}/{players.length}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Message */}
        {message && (
          <div className="mb-2 p-1.5 bg-yellow-50 border border-yellow-200 rounded text-center">
            <p className="text-yellow-800 text-xs">{message}</p>
          </div>
        )}

        {/* Setup Phase */}
        {gamePhase === "setup" && (
          <div className="border border-green-100 rounded-lg p-3 bg-white">
            <div className="flex items-center justify-between mb-2 px-2 py-1 bg-green-50 rounded">
              <span className="text-green-800 text-xs font-medium">
                Players:
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={removePlayer}
                  disabled={playerCount <= 2}
                  className={`w-6 h-6 rounded-full text-sm font-bold ${playerCount > 2 ? "bg-red-500 text-white" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}
                >
                  -
                </button>
                <span className="text-base font-bold text-green-800 w-6 text-center">
                  {playerCount}
                </span>
                <button
                  onClick={addPlayer}
                  disabled={playerCount >= 5}
                  className={`w-6 h-6 rounded-full text-sm font-bold ${playerCount < 5 ? "bg-green-500 text-white" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}
                >
                  +
                </button>
              </div>
            </div>

            <div className="space-y-1.5 max-h-[320px] overflow-y-auto">
              {players.map((player) => (
                <div
                  key={player.id}
                  className="border border-green-100 rounded p-1.5"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-green-800 text-xs w-7">
                      P{player.id}:
                    </span>
                    <input
                      type="text"
                      value={player.name}
                      onChange={(e) =>
                        updatePlayerName(player.id, e.target.value)
                      }
                      className="flex-1 px-1.5 py-1 text-xs border border-green-200 rounded focus:outline-none focus:border-green-500"
                      placeholder="Name"
                    />
                    <select
                      value={player.resort}
                      onChange={(e) =>
                        updatePlayerResort(player.id, e.target.value)
                      }
                      className="flex-1 px-1.5 py-1 text-xs border border-green-200 rounded focus:outline-none focus:border-green-500"
                    >
                      <option value="">Pick resort</option>
                      {resorts.map((resort) => (
                        <option key={resort.id} value={resort.name}>
                          {resort.image} {resort.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={startDestinationPhase}
              className="w-full mt-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold text-sm transition-all"
            >
              🎲 Start Game
            </button>
          </div>
        )}

        {/* Destination Review Phase */}
        {gamePhase === "destination" && (
          <div className="border border-green-100 rounded-lg p-3 bg-white">
            <p className="text-center text-xs font-semibold text-green-800 mb-2">
              🎯 Ready to play!
            </p>
            <div
              className={`grid gap-1.5 mb-3 ${players.length === 2 ? "grid-cols-2" : players.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}
            >
              {players.map((player) => (
                <div
                  key={player.id}
                  className="bg-green-50 rounded p-1.5 text-center border border-green-200"
                >
                  <p className="font-bold text-green-800 text-xs">
                    {player.name}
                  </p>
                  <p className="text-[10px] text-green-600 truncate">
                    {getResortShortName(player.resort)}
                  </p>
                </div>
              ))}
            </div>
            <button
              onClick={startPickingPhase}
              className="w-full py-1.5 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-semibold text-sm transition-all"
            >
              🎲 Start Guessing
            </button>
          </div>
        )}

        {gamePhase === "picking" && (
          <div className="space-y-2">
            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-2 text-white text-center">
              <p className="text-[10px]">🎲 YOUR TURN 🎲</p>
              <p className="text-base font-bold">
                {players[currentPlayerIndex]?.name}
              </p>
              <p className="text-[10px]">
                Wants: {getResortShortName(players[currentPlayerIndex]?.resort)}
              </p>
            </div>

            <div
              className={`grid gap-1.5 ${players.length === 2 ? "grid-cols-2" : players.length === 3 ? "grid-cols-3" : players.length === 4 ? "grid-cols-2" : "grid-cols-2"}`}
            >
              {players.map((player, idx) => (
                <div
                  key={player.id}
                  className={`rounded p-1.5 text-center ${idx === currentPlayerIndex ? "bg-yellow-100 border border-yellow-400" : player.hasPicked ? "bg-gray-50 border border-gray-200" : "bg-white border border-green-100"}`}
                >
                  <p
                    className={`font-bold text-xs truncate ${idx === currentPlayerIndex ? "text-yellow-800" : "text-green-800"}`}
                  >
                    {player.name}
                  </p>
                  {player.hasPicked ? (
                    <p className="text-sm font-bold text-green-700">
                      {player.number}
                    </p>
                  ) : (
                    <p className="text-[10px] text-gray-400">?</p>
                  )}
                </div>
              ))}
            </div>

            {/* Number Picker */}
            <div className="border border-green-100 rounded-lg p-3 bg-white">
              <p className="text-center text-xs font-medium text-green-800 mb-2">
                Pick a number (1-10)
              </p>
              <div className="grid grid-cols-5 gap-1.5 max-w-[200px] mx-auto">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                  <button
                    key={num}
                    onClick={() => pickNumber(num)}
                    disabled={!availableNumbers.includes(num)}
                    className={`h-9 text-sm font-bold rounded transition-all ${availableNumbers.includes(num) ? "bg-green-500 hover:bg-green-600 text-white" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}
                  >
                    {num}
                  </button>
                ))}
              </div>
              <p className="text-center text-[10px] text-green-600 mt-2">
                Available: {availableNumbers.sort((a, b) => a - b).join(",")}
              </p>
            </div>
          </div>
        )}

        {/* Winner Phase */}
        {gamePhase === "winner" && winner && (
          <div
            className={`border-2 border-yellow-400 rounded-lg p-3 bg-gradient-to-br from-yellow-50 to-green-50 text-center ${showAnimation ? "animate-pulse" : ""}`}
          >
            <div className="text-3xl mb-1">🏆</div>
            <p className="text-sm font-bold text-green-800 mb-1">
              WE HAVE A WINNER!
            </p>
            <div className="bg-yellow-400 rounded-lg p-2 mb-2">
              <p className="text-white text-xs">
                {winner.name} picked #{winner.number}!
              </p>
              <p className="text-white text-sm font-bold">
                Winning #{winningNumber}
              </p>
              <p className="text-white text-[10px] mt-1">
                Visits: {getResortShortName(winner.resort)}
              </p>
            </div>
            <button
              onClick={playAgain}
              className="px-4 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-semibold"
            >
              Play Again 🎲
            </button>
          </div>
        )}

        {/* Resort List - Collapsible */}
        <details className="mt-3 border border-green-100 rounded-lg">
          <summary className="text-[10px] font-semibold text-green-800 cursor-pointer p-1.5 text-center">
            🏨 View Kuriftu Resorts
          </summary>
          <div className="grid grid-cols-1 gap-1 p-1.5">
            {resorts.map((resort) => (
              <div key={resort.id} className="text-[10px] text-green-600">
                {resort.image} {resort.name} - {resort.location}
              </div>
            ))}
          </div>
        </details>
      </main>

      {/* Compact Footer */}
      <footer className="bg-green-50 text-green-600 py-1.5 border-t border-green-100 text-center text-[10px]">
        <p>Kuriftu Resorts • Adey AI Concierge</p>
      </footer>
    </div>
  );
}
