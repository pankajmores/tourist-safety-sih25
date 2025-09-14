import React, { useEffect, useRef } from "react";

function TouristMap() {
  const mapRef = useRef(null);

  useEffect(() => {
    // Wait until Google Maps script is loaded
    const initMap = () => {
      const map = new window.google.maps.Map(mapRef.current, {
        center: { lat: 18.5204, lng: 73.8567 }, // Pune (example)
        zoom: 12,
        styles: [
          { featureType: "poi", stylers: [{ visibility: "off" }] }, // Hide POIs
        ],
      });

      // Tourist marker
      new window.google.maps.Marker({
        position: { lat: 18.5204, lng: 73.8567 },
        map,
        title: "Tourist",
      });

      // Risk zone (red circle)
      new window.google.maps.Circle({
        strokeColor: "#FF0000",
        strokeOpacity: 0.8,
        strokeWeight: 2,
        fillColor: "#FF0000",
        fillOpacity: 0.35,
        map,
        center: { lat: 18.5204, lng: 73.8567 },
        radius: 2000, // 2 km
      });
    };

    if (window.google) {
      initMap();
    } else {
      window.initMap = initMap;
    }
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4"> Tourist Live Map</h2>
      <div
        ref={mapRef}
        className="w-full h-[500px] rounded-xl shadow-lg border"
      />
    </div>
  );
}

export default TouristMap;
