"use client";

import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function CodexMap({ puntos, asignaciones, setPuntos }: any) {
  const agregarPunto = (e: any) => {
    const lat = e.latlng.lat;
    const lng = e.latlng.lng;
    setPuntos([...puntos, { lat, lng }]);
  };

  const colores = ["cyan", "purple", "yellow", "lime"];

  return (
    <MapContainer
      center={[-33.02, -71.54]}
      zoom={13}
      style={{ height: "600px", width: "100%" }}
      onclick={agregarPunto}
      className="rounded-xl overflow-hidden shadow-xl"
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {puntos.map((p: any, i: number) => {
        const color =
          asignaciones.length > 0
            ? colores[asignaciones[i] % colores.length]
            : "cyan";

        return (
          <CircleMarker
            key={i}
            center={[p.lat, p.lng]}
            radius={6}
            pathOptions={{ color }}
          >
            <Popup>Punto #{i + 1}</Popup>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
