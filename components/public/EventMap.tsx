"use client";

import L from "leaflet";
import { MapContainer, Marker, Polyline, Popup, TileLayer } from "react-leaflet";
import { MapPin } from "lucide-react";
import type { EventSettings } from "@/lib/types";

type EventMapProps = {
  settings: EventSettings;
};

export function EventMap({ settings }: EventMapProps) {
  const position: [number, number] = [settings.venueLat, settings.venueLng];
  const origin: [number, number] = [settings.venueLat + 0.025, settings.venueLng - 0.035];
  const mapsUrl =
    settings.googleMapsUrl ??
    `https://www.google.com/maps/search/?api=1&query=${settings.venueLat},${settings.venueLng}`;

  const icon = L.divIcon({
    className: "",
    html:
      '<div style="display:grid;place-items:center;width:42px;height:42px;border-radius:999px;background:oklch(49% 0.19 28);box-shadow:0 0 30px oklch(49% 0.19 28 / 0.6);border:1px solid oklch(91% 0.025 74 / 0.7);color:oklch(91% 0.025 74);font-weight:700;">X</div>',
    iconSize: [42, 42],
    iconAnchor: [21, 21]
  });

  return (
    <div className="grid gap-4">
      <div className="rounded-[1.7rem] border border-bone/12 bg-bone/6 p-1.5 shadow-bevel">
        <div className="overflow-hidden rounded-[1.35rem]">
          <MapContainer center={position} zoom={15} scrollWheelZoom={false}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Polyline
              pathOptions={{ color: "#64f09a", weight: 5, opacity: 0.82 }}
              positions={[origin, position]}
            />
            <Marker position={position} icon={icon}>
              <Popup>
                <strong>{settings.venueName}</strong>
                <br />
                {settings.venueAddress}
              </Popup>
            </Marker>
          </MapContainer>
        </div>
      </div>

      <a
        href={mapsUrl}
        target="_blank"
        rel="noreferrer"
        className="group inline-flex min-h-12 w-fit items-center justify-center gap-3 rounded-full bg-bone px-5 py-3 text-sm font-semibold text-void shadow-signal transition duration-500 [transition-timing-function:var(--ease-out-expo)] hover:bg-phosphor active:scale-[0.98]"
      >
        <span>Abrir en Google Maps</span>
        <span
          aria-hidden="true"
          className="grid size-8 place-items-center rounded-full bg-void/10 transition duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-px"
        >
          <MapPin size={16} strokeWidth={1.7} />
        </span>
      </a>
    </div>
  );
}
