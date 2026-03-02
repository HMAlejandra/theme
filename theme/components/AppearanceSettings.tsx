"use client";

import { useState } from "react";
import { Sun, Moon, Monitor, Sparkles, Play, Image } from "lucide-react";

export default function AppearanceSettings() {
  const [theme, setTheme] = useState("light");
  const [accent, setAccent] = useState("purple");
  const [reduceMotion, setReduceMotion] = useState(true);
  const [autoPlay, setAutoPlay] = useState(true);
  const [highQuality, setHighQuality] = useState(false);

  const accentColors = [
    { name: "red", class: "bg-red-400" },
    { name: "yellow", class: "bg-yellow-400" },
    { name: "green", class: "bg-green-400" },
    { name: "purple", class: "bg-purple-500" },
    { name: "pink", class: "bg-pink-400" },
  ];

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 space-y-6">
        
        {/* Header */}
        <div>
          <h2 className="text-xl font-semibold text-gray-800">
            Appearance
          </h2>
          <p className="text-sm text-gray-500">
            Set or customize your preferences for the system
          </p>
        </div>

        {/* Language */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">
            Language
          </label>
          <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none">
            <option>English</option>
            <option>Spanish</option>
          </select>
        </div>

        {/* Interface Theme */}
        <div>
          <label className="text-sm font-medium text-gray-700">
            Interface theme
          </label>
          <p className="text-xs text-gray-500 mb-3">
            Customize your application appearance
          </p>

          <div className="grid grid-cols-3 gap-3">
            {["auto", "light", "dark"].map((item) => (
              <button
                key={item}
                onClick={() => setTheme(item)}
                className={`relative rounded-xl border p-2 flex flex-col items-center justify-center transition-all
                  ${
                    theme === item
                      ? "border-purple-500 ring-2 ring-purple-300"
                      : "border-gray-200"
                  }
                `}
              >
                <div className="h-14 w-full rounded-lg bg-gradient-to-br from-gray-200 to-gray-300 mb-2"></div>

                <span className="text-xs capitalize text-gray-700">
                  {item}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Accent Color */}
        <div>
          <label className="text-sm font-medium text-gray-700">
            Accent color
          </label>
          <p className="text-xs text-gray-500 mb-2">
            Pick your platform's main color
          </p>

          <div className="flex gap-3">
            {accentColors.map((color) => (
              <button
                key={color.name}
                onClick={() => setAccent(color.name)}
                className={`h-6 w-6 rounded-full ${color.class} transition-all
                  ${
                    accent === color.name
                      ? "ring-2 ring-offset-2 ring-gray-400"
                      : ""
                  }
                `}
              />
            ))}
          </div>
        </div>

        {/* Toggles */}
        <div className="space-y-4">
          <ToggleItem
            label="Reduce motion"
            icon={<Sparkles size={16} />}
            enabled={reduceMotion}
            setEnabled={setReduceMotion}
          />

          <ToggleItem
            label="Auto play"
            icon={<Play size={16} />}
            enabled={autoPlay}
            setEnabled={setAutoPlay}
          />

          <ToggleItem
            label="High quality photo"
            icon={<Image size={16} />}
            enabled={highQuality}
            setEnabled={setHighQuality}
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-between items-center pt-4">
          <button className="text-sm text-gray-400 hover:text-gray-600">
            Reset to default
          </button>

          <div className="flex gap-3">
            <button className="px-4 py-2 text-sm rounded-lg border border-gray-200 hover:bg-gray-50">
              Cancel
            </button>

            <button className="px-4 py-2 text-sm rounded-lg bg-purple-600 text-white shadow-md hover:bg-purple-700 transition">
              Save Preferences
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Toggle Component */
function ToggleItem({
  label,
  icon,
  enabled,
  setEnabled,
}: {
  label: string;
  icon: React.ReactNode;
  enabled: boolean;
  setEnabled: (val: boolean) => void;
}) {
  return (
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-2 text-sm text-gray-700">
        {icon}
        {label}
      </div>

      <button
        onClick={() => setEnabled(!enabled)}
        className={`w-10 h-5 flex items-center rounded-full p-1 transition-colors duration-300
          ${enabled ? "bg-purple-600" : "bg-gray-300"}
        `}
      >
        <div
          className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300
            ${enabled ? "translate-x-5" : ""}
          `}
        />
      </button>
    </div>
  );
}