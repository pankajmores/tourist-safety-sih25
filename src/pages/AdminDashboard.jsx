import React, { useEffect, useRef, useState } from "react";

export default function AdminDashboard() {
  const mapRef = useRef(null);
  const mapElement = useRef(null);
  const markersRef = useRef([]);
  const [alerts, setAlerts] = useState([]);
  const [tourists, setTourists] = useState([]);

  // Initialize Google Map
  useEffect(() => {
    const initMap = () => {
      if (!window.google) return setTimeout(initMap, 200);
      if (!mapElement.current) return;

      const map = new window.google.maps.Map(mapElement.current, {
        center: { lat: 20.5937, lng: 78.9629 },
        zoom: 5,
      });
      mapRef.current = map;
    };
    initMap();
  }, []);

  // Load saved alerts & tourists from localStorage
  useEffect(() => {
    setAlerts(JSON.parse(localStorage.getItem("alerts") || "[]"));
    setTourists(JSON.parse(localStorage.getItem("tourists") || "[]"));
  }, []);

  // Event listener for instant updates (panic / blockchain)
  useEffect(() => {
    function handleEvent(e) {
      const d = e.detail;
      if (d.kind === "alert") {
        setAlerts((prev) => {
          const updated = [d.alert, ...prev];
          localStorage.setItem("alerts", JSON.stringify(updated));
          return updated;
        });

        // Add marker on map
        if (d.alert.location && mapRef.current) {
          const marker = new window.google.maps.Marker({
            position: d.alert.location,
            map: mapRef.current,
            title: "🚨 Panic Alert",
          });
          markersRef.current.push(marker);
          mapRef.current.setCenter(d.alert.location);
          mapRef.current.setZoom(10);
        }
      }
    }

    window.addEventListener("app:event", handleEvent);
    return () => window.removeEventListener("app:event", handleEvent);
  }, []);

  // Alert actions
  const acknowledgeAlert = (idx) => {
    const updated = [...alerts];
    updated[idx].status = "acknowledged";
    setAlerts(updated);
    localStorage.setItem("alerts", JSON.stringify(updated));
  };

  const resolveAlert = (idx) => {
    const updated = [...alerts];
    updated[idx].status = "resolved";
    setAlerts(updated);
    localStorage.setItem("alerts", JSON.stringify(updated));
  };

  return (
    <div className="grid md:grid-cols-3 gap-6 p-4">
      {/* Map */}
      <div className="md:col-span-2 bg-white p-4 rounded shadow">
        <h2 className="text-xl font-bold"> Admin Map View</h2>
        <div ref={mapElement} className="mt-4 w-full h-[500px] rounded shadow"></div>
      </div>

      {/* Alert Center */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-bold mb-2"> Alert Center</h3>
        <div className="space-y-3 max-h-96 overflow-auto">
          {alerts.length === 0 && (
            <div className="text-sm text-gray-500">No alerts yet.</div>
          )}
          {alerts.map((a, idx) => (
            <div
              key={idx}
              className={`p-3 border rounded ${
                a.type === "panic"
                  ? a.status === "new"
                    ? "border-red-400 bg-red-50"
                    : "border-gray-300 bg-gray-50"
                  : "bg-white"
              }`}
            >
              <div className="text-sm font-semibold">
                {a.type?.toUpperCase() || "ALERT"} - {a.status?.toUpperCase() || "NEW"}
              </div>
              <div className="text-xs text-gray-600">Tourist: {a.touristId}</div>
              <div className="text-xs text-gray-500 mt-1">{a.detail}</div>
              {a.translated && (
                <div className="text-xs text-green-700 mt-1 font-medium">
                  ({a.translated})
                </div>
              )}
              <div className="text-xs text-gray-400 mt-1">{a.ts}</div>
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => acknowledgeAlert(idx)}
                  className="text-sm px-2 py-1 rounded border"
                >
                  Acknowledge
                </button>
                <button
                  onClick={() => resolveAlert(idx)}
                  className="text-sm px-2 py-1 rounded border"
                >
                  Resolve
                </button>
                <button className="text-sm px-2 py-1 rounded bg-blue-600 text-white">
                  Generate FIR
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Safety Scoreboard */}
        <h3 className="font-bold mt-4"> Safety Score Board</h3>
        <div className="mt-2 space-y-2">
          {tourists.length === 0 && (
            <div className="text-sm text-gray-500">No tourists registered yet.</div>
          )}
          {tourists.map((t, idx) => (
            <div
              key={idx}
              className="flex justify-between items-center py-2 border-b"
            >
              <div>
                <div className="font-semibold">{t.name}</div>
                <div className="text-xs text-gray-600">{t.trip}</div>
              </div>
              <div
                className={`px-3 py-1 rounded ${
                  t.safetyScore < 50
                    ? "bg-red-100 text-red-700"
                    : "bg-green-100 text-green-700"
                }`}
              >
                {t.safetyScore ?? 90}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
