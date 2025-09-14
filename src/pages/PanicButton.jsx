// src/pages/PanicButton.jsx
import React, { useState } from "react";

export default function PanicButtonPage() {
  const [language, setLanguage] = useState("hi"); // default: Hindi

  const languages = [
    { code: "hi", label: "Hindi" },
    { code: "es", label: "Spanish" },
    { code: "fr", label: "French" },
    { code: "de", label: "German" },
  ];

  async function triggerPanic() {
    const message = "🚨 Tourist pressed Panic Button";
    let translatedText = null;

    try {
      const res = await fetch("https://libretranslate.de/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          q: message,
          source: "en",
          target: language,
          format: "text",
        }),
      });

      const data = await res.json();
      translatedText = data.translatedText;
    } catch (err) {
      console.error("Translation failed:", err);
      translatedText = "(translation unavailable)";
    }

    const panicAlert = {
      type: "panic",
      touristId: "T123",
      location: { lat: 28.7041, lng: 77.1025 },
      detail: message,
      translated: translatedText,
      ts: new Date().toISOString(),
      status: "new",
    };

    // Dispatch alert → AdminDashboard instantly gets it
    window.dispatchEvent(
      new CustomEvent("app:event", { detail: { kind: "alert", alert: panicAlert } })
    );

    alert(`🚨 Panic alert sent! Admin sees English + ${language.toUpperCase()}.`);
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100 gap-6">
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className="px-3 py-2 border rounded"
      >
        {languages.map((l) => (
          <option key={l.code} value={l.code}>
            {l.label}
          </option>
        ))}
      </select>

      <button
        onClick={triggerPanic}
        className="bg-red-600 text-white px-12 py-6 rounded-full shadow-xl text-2xl font-bold animate-pulse hover:scale-110 transition"
      >
         PANIC
      </button>
    </div>
  );
}
