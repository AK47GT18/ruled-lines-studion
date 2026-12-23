"use client";

import { useState } from "react";

interface RoomSpec {
  id: string;
  name: string;
  area: string;
  ceiling: string;
  finish: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

type FloorKey = "1st" | "2nd";

const FLOOR_PLANS: Record<
  FloorKey,
  {
    label: string;
    total: string;
    rooms: RoomSpec[];
  }
> = {
  "1st": {
    label: "1st Floor — Living & Courtyard",
    total: "284 m²",
    rooms: [
      {
        id: "living",
        name: "Living Pavilion",
        area: "54 m²",
        ceiling: "3.8 m",
        finish: "Board-formed concrete & smoked oak",
        x: 40,
        y: 40,
        w: 220,
        h: 170,
      },
      {
        id: "kitchen",
        name: "Gallery Kitchen",
        area: "34 m²",
        ceiling: "3.4 m",
        finish: "Brushed basalt stone & blackened steel",
        x: 260,
        y: 40,
        w: 150,
        h: 170,
      },
      {
        id: "atrium",
        name: "Double-Height Atrium",
        area: "38 m²",
        ceiling: "6.8 m",
        finish: "Architectural concrete & skylight louver",
        x: 410,
        y: 40,
        w: 130,
        h: 110,
      },
      {
        id: "studio",
        name: "Private Studio",
        area: "26 m²",
        ceiling: "3.4 m",
        finish: "Acoustic timber slats & terrazzo",
        x: 40,
        y: 210,
        w: 160,
        h: 130,
      },
      {
        id: "courtyard",
        name: "Reflecting Court",
        area: "62 m²",
        ceiling: "Open Sky",
        finish: "Basalt pavers & perimeter water court",
        x: 200,
        y: 210,
        w: 210,
        h: 130,
      },
      {
        id: "garage",
        name: "Utility & Core",
        area: "70 m²",
        ceiling: "3.0 m",
        finish: "Sealed architectural concrete",
        x: 410,
        y: 150,
        w: 130,
        h: 190,
      },
    ],
  },
  "2nd": {
    label: "2nd Floor — Cantilevered Suites",
    total: "200 m²",
    rooms: [
      {
        id: "primary",
        name: "Primary Cantilever Suite",
        area: "48 m²",
        ceiling: "3.2 m",
        finish: "Warm cedar soffit & travertine",
        x: 40,
        y: 40,
        w: 230,
        h: 150,
      },
      {
        id: "bath",
        name: "Monolith Bath",
        area: "22 m²",
        ceiling: "3.2 m",
        finish: "Honed Nero Marquina & bronze",
        x: 270,
        y: 40,
        w: 130,
        h: 150,
      },
      {
        id: "gallery",
        name: "Upper Bridge",
        area: "36 m²",
        ceiling: "3.2 m",
        finish: "Blackened steel balustrade",
        x: 400,
        y: 40,
        w: 140,
        h: 150,
      },
      {
        id: "guest1",
        name: "Guest Suite East",
        area: "34 m²",
        ceiling: "3.0 m",
        finish: "White oak & lime plaster",
        x: 40,
        y: 190,
        w: 180,
        h: 130,
      },
      {
        id: "terrace",
        name: "Roof Terrace",
        area: "60 m²",
        ceiling: "Open Sky",
        finish: "Charred larch decking",
        x: 220,
        y: 190,
        w: 320,
        h: 130,
      },
    ],
  },
};

const HOUSE_SPECS = [
  { label: "TOTAL AREA", value: "484 m²" },
  { label: "FLOORS", value: "2 + Roof Deck" },
  { label: "BEDROOMS", value: "3 Suites" },
  { label: "BATHROOMS", value: "4" },
  { label: "CEILING HEIGHT", value: "3.4 m – 6.8 m" },
  { label: "STRUCTURE", value: "Concrete & Blackened Steel" },
  { label: "ESTIMATED BUILD", value: "MWK 820,000,000" },
];

export default function InteractiveFloorPlan() {
  const [floor, setFloor] = useState<FloorKey>("1st");
  const [activeRoomId, setActiveRoomId] = useState<string>("living");

  const currentFloor = FLOOR_PLANS[floor];
  const activeRoom =
    currentFloor.rooms.find((r) => r.id === activeRoomId) ??
    currentFloor.rooms[0];

  return (
    <section
      id="blueprint"
      className="scroll-blur-section py-20 md:py-28 px-5 md:px-10 bg-[#F6F5F1] text-[#0A0A0A] border-t border-black/8"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="h-[2px] w-6 bg-[#FF4D00]" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#66645E]">
                Electronic Blueprint · Project №85
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
              Interactive Floor Plan
            </h2>
          </div>

          <div className="inline-flex rounded-full border border-black/12 bg-white p-1">
            {(["1st", "2nd"] as FloorKey[]).map((key) => {
              const selected = floor === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setFloor(key);
                    setActiveRoomId(FLOOR_PLANS[key].rooms[0].id);
                  }}
                  className={`rounded-full px-5 py-2 font-mono-tech text-xs uppercase tracking-[0.14em] transition-all ${
                    selected
                      ? "bg-[#0A0A0A] text-white"
                      : "text-[#0A0A0A]/65 hover:text-[#0A0A0A]"
                  }`}
                >
                  {key === "1st" ? "1st Floor" : "2nd Floor"}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Interactive CAD SVG Blueprint */}
          <div className="scroll-curtain lg:col-span-7 rounded-[20px] border border-black/10 bg-white p-5 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.04)]">
            <div className="flex items-center justify-between border-b border-black/10 pb-4 mb-6">
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#66645E]">
                {currentFloor.label}
              </span>
              <span className="font-mono-tech text-xs font-medium text-[#FF4D00]">
                {currentFloor.total}
              </span>
            </div>

            <svg
              viewBox="0 0 580 380"
              className="w-full h-auto select-none"
              role="img"
              aria-label={`Interactive architectural floor plan for ${currentFloor.label}`}
            >
              <line
                x1="20"
                y1="24"
                x2="560"
                y2="24"
                stroke="rgba(10,10,10,0.16)"
                strokeDasharray="4 4"
              />
              <text
                x="40"
                y="18"
                fill="rgba(10,10,10,0.45)"
                fontSize="10"
                fontFamily="monospace"
              >
                0.00m
              </text>
              <text
                x="280"
                y="18"
                fill="rgba(10,10,10,0.45)"
                fontSize="10"
                fontFamily="monospace"
              >
                10.00m
              </text>
              <text
                x="510"
                y="18"
                fill="rgba(10,10,10,0.45)"
                fontSize="10"
                fontFamily="monospace"
              >
                20.00m
              </text>

              {currentFloor.rooms.map((room) => {
                const isSelected = room.id === activeRoom.id;
                return (
                  <g
                    key={room.id}
                    onMouseEnter={() => setActiveRoomId(room.id)}
                    onClick={() => setActiveRoomId(room.id)}
                    className="cursor-pointer transition-all"
                  >
                    <rect
                      x={room.x}
                      y={room.y}
                      width={room.w}
                      height={room.h}
                      fill={
                        isSelected
                          ? "rgba(255, 77, 0, 0.1)"
                          : "rgba(10, 10, 10, 0.015)"
                      }
                      stroke={isSelected ? "#FF4D00" : "#0A0A0A"}
                      strokeWidth={isSelected ? 2.25 : 1.25}
                    />
                    <text
                      x={room.x + room.w / 2}
                      y={room.y + room.h / 2 - 4}
                      textAnchor="middle"
                      fill={isSelected ? "#FF4D00" : "#0A0A0A"}
                      fontSize="11"
                      fontWeight="600"
                      fontFamily="sans-serif"
                    >
                      {room.name}
                    </text>
                    <text
                      x={room.x + room.w / 2}
                      y={room.y + room.h / 2 + 14}
                      textAnchor="middle"
                      fill={isSelected ? "#0A0A0A" : "rgba(10,10,10,0.55)"}
                      fontSize="11"
                      fontFamily="monospace"
                    >
                      {room.area}
                    </text>
                  </g>
                );
              })}

              <g transform="translate(532, 355)">
                <circle
                  cx="0"
                  cy="0"
                  r="14"
                  fill="none"
                  stroke="#0A0A0A"
                  strokeWidth="1"
                />
                <path d="M0,-10 L4,4 L0,1 L-4,4 Z" fill="#FF4D00" />
              </g>
            </svg>

            <div className="mt-6 rounded-xl border border-black/10 bg-[#F6F5F1] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#FF4D00]">
                  Selected Zone
                </div>
                <div className="font-display text-lg font-semibold text-[#0A0A0A] mt-0.5">
                  {activeRoom.name}
                </div>
                <div className="text-xs text-[#66645E] mt-0.5">
                  {activeRoom.finish}
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div>
                  <div className="font-mono-tech text-[10px] text-[#66645E]">
                    AREA
                  </div>
                  <div className="font-mono-tech text-base font-medium text-[#FF4D00]">
                    {activeRoom.area}
                  </div>
                </div>
                <div>
                  <div className="font-mono-tech text-[10px] text-[#66645E]">
                    CEILING
                  </div>
                  <div className="font-mono-tech text-base font-medium text-[#0A0A0A]">
                    {activeRoom.ceiling}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* House Layout Table (Inspired by Image 1) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#0A0A0A] mb-6">
                House layout
              </h3>
              <div className="divide-y divide-black/10 border-y border-black/10">
                {HOUSE_SPECS.map((spec, idx) => (
                  <div
                    key={spec.label}
                    className={`flex items-center justify-between py-4 px-2 ${
                      idx === HOUSE_SPECS.length - 1
                        ? "bg-[#0A0A0A] text-white px-4 rounded-xl mt-3 border-none"
                        : ""
                    }`}
                  >
                    <span
                      className={`font-mono-tech text-xs tracking-[0.14em] ${
                        idx === HOUSE_SPECS.length - 1
                          ? "text-[#FF4D00]"
                          : "text-[#66645E]"
                      }`}
                    >
                      {spec.label}
                    </span>
                    <span className="font-display text-base font-semibold">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-6 text-sm text-[#52504B] leading-relaxed">
              Hover or tap any zone in the electronic CAD plan to inspect room
              area, ceiling clearance, and architectural material finish.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
