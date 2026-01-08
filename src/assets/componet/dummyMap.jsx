import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

export default function DummyMap() {
  return (
    <MapContainer
      center={[13.0827, 80.2707]} // Dummy location (Chennai)
      zoom={13}
      scrollWheelZoom={false}
      style={{ height: "300px", width: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker position={[13.0827, 80.2707]} icon={markerIcon}>
        <Popup>Dummy Location</Popup>
      </Marker>
    </MapContainer>
  );
}
