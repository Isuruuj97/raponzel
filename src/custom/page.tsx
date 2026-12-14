
"use client";

import { useState } from "react";

export default function CustomPage() {
  const [description, setDescription] = useState("");
  const [fit, setFit] = useState("Oversized");
  const [colour, setColour] = useState("Black");
  const [size, setSize] = useState("M");
  const [message, setMessage] = useState("");

  function handleSubmit() {
    if (!description.trim()) {
      setMessage("Please describe your T-shirt design first.");
      return;
    }

    setMessage(
      "Your design brief is ready! AI artwork generation will be connected in a later step."
    );
  }

  const colours = ["Black", "Dark Red", "Grey", "Cream"];
  const sizes = ["S", "M", "L", "XL", "XXL"];

  return (
    <main className="min-h-screen bg-black text-white px-6 py-16">
      <div className="max-w-5xl mx-auto">
        <p className="text-red-500 tracking-[0.35em] mb-4">
          YOUR IDEA. YOUR IDENTITY.
        </p>

        <h1 className="text-4xl md:text-6xl font-black mb-6">
          CREATE YOUR OWN DESIGN
        </h1>

        <p className="text-gray-300 text-lg mb-12">
          Bring your imagination to life. Describe your artwork
          and customise your RAPONZEL T-shirt.
        </p>

        <div className="border border-red-900 bg-[#100707] p-6 md:p-10 space-y-8">
          <div>
            <label className="block font-bold mb-3">
              01. DESCRIBE YOUR DESIGN
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Example: A powerful warrior meditating under a red moon, with a sword and the words BUILD YOURSELF..."
              maxLength={1000}
              rows={5}
              className="w-full bg-black border border-gray-700 p-4 text-white outline-none focus:border-red-600"
            />

            <p className="text-gray-500 text-sm mt-2">
              {description.length}/1000 characters
            </p>
          </div>

          <div>
            <label className="block font-bold mb-3">
              02. CHOOSE YOUR FIT
            </label>

            <div className="flex gap-3 flex-wrap">
              {["Oversized", "Regular"].map((option) => (
                <button
                  key={option}
                  onClick={() => setFit(option)}
                  className={`px-7 py-3 border ${
                    fit === option
                      ? "bg-red-700 border-red-700"
                      : "border-gray-600"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-bold mb-3">
              03. CHOOSE YOUR COLOUR
            </label>

            <div className="flex gap-3 flex-wrap">
              {colours.map((option) => (
                <button
                  key={option}
                  onClick={() => setColour(option)}
                  className={`px-5 py-3 border ${
                    colour === option
                      ? "border-red-500 bg-red-950"
                      : "border-gray-600"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-bold mb-3">
              04. SELECT YOUR SIZE
            </label>

            <div className="flex gap-3 flex-wrap">
              {sizes.map((option) => (
                <button
                  key={option}
                  onClick={() => setSize(option)}
                  className={`w-14 h-12 border ${
                    size === option
                      ? "bg-red-700 border-red-700"
                      : "border-gray-600"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-800 pt-6">
            <h2 className="text-xl font-bold mb-4">
              YOUR CUSTOM T-SHIRT
            </h2>

            <p className="text-gray-300">
              Fit: {fit}
            </p>
            <p className="text-gray-300">
              Colour: {colour}
            </p>
            <p className="text-gray-300">
              Size: {size}
            </p>
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-red-700 hover:bg-red-600 py-5 font-bold tracking-widest"
          >
            PREPARE MY DESIGN
          </button>

          {message && (
            <p className="text-red-400 text-center">
              {message}
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
