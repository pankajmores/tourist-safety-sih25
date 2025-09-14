import React, { useState } from "react";
import QRCodeCard from "../components/QRCodeCard";

function generateId() {
  return "TID-" + Math.random().toString(36).slice(2, 9).toUpperCase();
}

export default function TouristRegister() {
  const [form, setForm] = useState({ name: "", trip: "" });
  const [kycName, setKycName] = useState("");
  const [digitalId, setDigitalId] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    const id = generateId();
    const payload = {
      id,
      name: form.name,
      trip: form.trip,
      kyc: kycName || "mock-kyc",
      createdAt: new Date().toISOString(),
      location: { lat: 28.7041, lng: 77.1025 }, // default (Delhi)
      safetyScore: 95,
    };

    // save in localStorage as "tourists"
    const existing = JSON.parse(localStorage.getItem("tourists") || "[]");
    existing.push(payload);
    localStorage.setItem("tourists", JSON.stringify(existing));

    setDigitalId(JSON.stringify(payload));
    // Log blockchain event (simulate)
    const event = { type: "registration", touristId: id, payload, ts: new Date().toISOString() };
    window.dispatchEvent(new CustomEvent("app:event", { detail: { kind: "blockchain_event", event } }));
    alert("Registered! Digital ID generated below.");
  }

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-bold mb-4"> Tourist Registration</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Full name"
            className="w-full p-2 border rounded"
          />
          <input
            value={form.trip}
            onChange={(e) => setForm({ ...form, trip: e.target.value })}
            placeholder="Trip details (e.g., Delhi → Agra)"
            className="w-full p-2 border rounded"
          />
          <input
            value={kycName}
            onChange={(e) => setKycName(e.target.value)}
            placeholder="Mock KYC (upload simulated)"
            className="w-full p-2 border rounded"
          />
          <div className="flex gap-2">
            <button className="bg-blue-600 text-white px-4 py-2 rounded">Generate QR</button>
            <button
              type="button"
              onClick={() => {
                // quick sim: add another tourist with slightly different coords
                setForm({ name: "Demo Tourist", trip: "Mock Trip" });
              }}
              className="px-4 py-2 border rounded"
            >
              Fill Demo
            </button>
          </div>
        </form>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-2">Your Digital ID</h3>
        {digitalId ? (
          <QRCodeCard value={digitalId} />
        ) : (
          <div className="bg-white p-6 rounded shadow text-center">No ID yet — register to create.</div>
        )}
      </div>
    </div>
  );
}
