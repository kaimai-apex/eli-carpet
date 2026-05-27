"use client";

import { MapContainer, TileLayer, Circle, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { business } from "@/lib/business";
import "leaflet/dist/leaflet.css";

const icon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

export default function ServiceAreaMapInner() {
  const center: [number, number] = [business.geo.lat, business.geo.lng];

  return (
    <div className="h-[400px] rounded-2xl overflow-hidden border border-stone/50 shadow-sm">
      <MapContainer
        center={center}
        zoom={11}
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={center} icon={icon}>
          <Popup>
            <strong>{business.displayName}</strong>
            <br />
            {business.address.street}
          </Popup>
        </Marker>
        <Circle
          center={center}
          radius={8000}
          pathOptions={{
            color: business.brand.accent,
            fillColor: business.brand.accent,
            fillOpacity: 0.15,
          }}
        />
      </MapContainer>
    </div>
  );
}
