// mapBox.jsx
import React, { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

// ⭐ IMPORTANT: Put your real Mapbox Public Token here:
mapboxgl.accessToken = "YOUR_MAPBOX_ACCESS_TOKEN";

export default function Mapbox({ formData, setFormData, readOnly }) {
  const mapContainer = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    if (mapRef.current) return; // prevents reinitializing

    const lng = formData.markerX || 78.0;
    const lat = formData.markerY || 10.0;

    // Initialize map
    mapRef.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/streets-v11",
      center: [lng, lat],
      zoom: 10,
    });

    // Add marker
    markerRef.current = new mapboxgl.Marker({ color: "red" })
      .setLngLat([lng, lat])
      .addTo(mapRef.current);

    // On map click (only in edit mode)
    if (!readOnly && typeof setFormData === "function") {
      mapRef.current.on("click", async (e) => {
        const clickLng = e.lngLat.lng;
        const clickLat = e.lngLat.lat;

        // Move marker
        markerRef.current.setLngLat([clickLng, clickLat]);

        // Reverse geocoding request
        const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${clickLng},${clickLat}.json?access_token=${mapboxgl.accessToken}&limit=1`;

        let address = "Unknown Location";

        try {
          const response = await fetch(url);
          const data = await response.json();

          if (data.features && data.features.length > 0) {
            const place = data.features[0];

            // Extract readable address
            const main = place.text || "";
            const number = place.address || "";

            let city = "";
            let state = "";
            let pincode = "";

            (place.context || []).forEach((c) => {
              if (c.id.includes("place")) city = c.text;
              if (c.id.includes("region")) state = c.text;
              if (c.id.includes("postcode")) pincode = c.text;
            });

            address = [number + " " + main, city, state, pincode]
              .filter(Boolean)
              .join(", ");
          }
        } catch (err) {
          console.error("Reverse geocoding error", err);
        }

        // Update form fields
        setFormData((prev) => ({
          ...prev,
          markerX: clickLng,
          markerY: clickLat,
          location: address, // ⭐ sets exact address
        }));
      });
    }
  }, []);

  return (
    <div
      ref={mapContainer}
      className="mapbox-container"
      style={{ width: "100%", height: "100%", borderRadius: "12px" }}
    />
  );
}
