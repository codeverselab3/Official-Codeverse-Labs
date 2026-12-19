"use client";

import { useRef } from "react";
import { cn } from "@/lib/format";

type Tone = "pearl" | "plum" | "lilac";

type Node = {
  id: string;
  x: number;
  y: number;
  z: number;
  size: number;
  tone: Tone;
  delay: string;
  duration: string;
};

/**
 * "Idea Lattice" — signature sculpture Codeverse Labs.
 * Rangkaian node modular yang saling terhubung: ide, engineering, dan evolusi
 * teknologi. Dibangun murni dengan CSS 3D + gradient (tanpa WebGL) sehingga
 * ringan, responsif, dan selalu punya fallback yang tampil di semua perangkat.
 */
const nodes: Node[] = [
  { id: "core", x: 50, y: 47, z: 90, size: 12, tone: "plum", delay: "0s", duration: "8s" },
  { id: "a", x: 29, y: 63, z: 130, size: 6, tone: "pearl", delay: "-1.6s", duration: "9s" },
  { id: "b", x: 72, y: 58, z: -20, size: 8, tone: "pearl", delay: "-3.1s", duration: "7.4s" },
  { id: "c", x: 61, y: 27, z: 40, size: 4.5, tone: "lilac", delay: "-2.2s", duration: "8.6s" },
  { id: "d", x: 37, y: 31, z: -70, size: 3.6, tone: "pearl", delay: "-4.4s", duration: "10s" },
  { id: "e", x: 82, y: 79, z: 70, size: 3.2, tone: "plum", delay: "-0.8s", duration: "9.4s" },
  { id: "f", x: 19, y: 80, z: 20, size: 4.2, tone: "lilac", delay: "-5.2s", duration: "8.2s" },
  { id: "g", x: 68, y: 84, z: -50, size: 2.6, tone: "pearl", delay: "-2.8s", duration: "7.8s" },
  { id: "h", x: 86, y: 38, z: 110, size: 2.2, tone: "lilac", delay: "-6s", duration: "9.8s" },
  { id: "i", x: 14, y: 44, z: -40, size: 2.4, tone: "plum", delay: "-3.7s", duration: "8.8s" },
];

const edges: [string, string][] = [
  ["core", "a"],
  ["core", "b"],
  ["core", "c"],
  ["core", "d"],
  ["a", "f"],
  ["b", "e"],
  ["b", "g"],
  ["c", "h"],
  ["d", "i"],
  ["a", "b"],
];

const nodeSurface: Record<Tone, string> = {
  pearl:
    "radial-gradient(circle at 32% 26%, #ffffff 0%, #f7f1f7 18%, #e6d6e5 42%, #b9a0bb 66%, #5f4a5e 88%, #211521 100%)",
  plum:
    "radial-gradient(circle at 32% 26%, #f7e9f1 0%, #d9b3cb 20%, #a97193 46%, #5a2d4c 72%, #2a1424 92%, #12080f 100%)",
  lilac:
    "radial-gradient(circle at 32% 26%, #ffffff 0%, #f0e3f4 18%, #d8b4e2 42%, #a15fb4 68%, #4f275d 90%, #24122b 100%)",
};

/** Bulatkan agar string style server dan client identik (menghindari hydration mismatch). */
const round = (value: number, precision = 3) => Number(value.toFixed(precision));

function midpoint(a: Node, b: Node) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  return {
    left: round((a.x + b.x) / 2),
    top: round((a.y + b.y) / 2),
    length: round(Math.hypot(dx, dy)),
    angle: round((Math.atan2(dy, dx) * 180) / Math.PI),
    z: round((a.z + b.z) / 2, 1),
  };
}

export function SignatureSculpture({ className }: { className?: string }) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const byId = new Map(nodes.map((node) => [node.id, node]));

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    const scene = sceneRef.current;
    if (!scene) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = scene.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    scene.style.setProperty("--tilt-x", `${6 - py * 14}deg`);
    scene.style.setProperty("--tilt-y", `${px * 20}deg`);
  }

  function resetTilt() {
    const scene = sceneRef.current;
    if (!scene) return;
    scene.style.setProperty("--tilt-x", "6deg");
    scene.style.setProperty("--tilt-y", "0deg");
  }

  return (
    <div
      ref={sceneRef}
      aria-hidden
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      className={cn(
        "sculpture-scene relative mx-auto aspect-square w-full max-w-[560px] select-none [perspective:1400px]",
        className,
      )}
    >
      {/* Ambient light */}
      <div className="absolute inset-[4%] rounded-full bg-[radial-gradient(circle_at_36%_30%,rgb(112_58_94/0.24),transparent_58%),radial-gradient(circle_at_70%_64%,rgb(161_95_180/0.2),transparent_56%),radial-gradient(circle_at_50%_88%,rgb(216_180_226/0.2),transparent_54%)] blur-2xl" />

      {/* Ground shadow */}
      <div className="absolute inset-x-[18%] bottom-[7%] h-[12%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgb(31_15_27/0.28),transparent_70%)] blur-xl" />

      {/* Faint architectural frame */}
      <div className="absolute inset-[12%] rounded-full border border-ink-300/40" />
      <div className="absolute inset-[24%] rounded-full border border-dashed border-ink-300/50" />

      <div className="sculpture-assembly absolute inset-0 [transform-style:preserve-3d]">
        {/* Orbit rings */}
        <div
          className="absolute top-1/2 left-1/2 h-[78%] w-[78%] rounded-full border border-brand-400/40"
          style={{ transform: "translate(-50%, -50%) translateZ(-110px) rotateX(74deg) rotateZ(-14deg)" }}
        />
        <div
          className="sculpture-orbit absolute top-1/2 left-1/2 h-[58%] w-[58%] rounded-full border border-accent-400/45"
          style={{ transform: "translate(-50%, -50%) translateZ(-60px) rotateX(70deg) rotateZ(18deg)" }}
        >
          <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-accent-400 shadow-[0_0_14px_rgb(204_140_85/0.9)]" />
        </div>

        {/* Connectors */}
        {edges.map(([fromId, toId]) => {
          const from = byId.get(fromId);
          const to = byId.get(toId);
          if (!from || !to) return null;
          const mid = midpoint(from, to);
          return (
            <span
              key={`${fromId}-${toId}`}
              className="absolute h-[1.5px] origin-center"
              style={{
                left: `${mid.left}%`,
                top: `${mid.top}%`,
                width: `${mid.length}%`,
                transform: `translate(-50%, -50%) translateZ(${mid.z}px) rotate(${mid.angle}deg)`,
                backgroundImage:
                  "linear-gradient(90deg, rgb(112 58 94 / 0), #d9b8d0 18%, #ffffff 50%, #a97193 82%, rgb(112 58 94 / 0))",
                boxShadow: "0 1px 3px rgb(31 15 27 / 0.22)",
              }}
            />
          );
        })}

        {/* Nodes */}
        {nodes.map((node) => (
          <span
            key={node.id}
            className="sculpture-node absolute rounded-full"
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              width: `${node.size}%`,
              aspectRatio: "1",
              transform: `translate(-50%, -50%) translateZ(${node.z}px)`,
              animationDelay: node.delay,
              animationDuration: node.duration,
              backgroundImage: nodeSurface[node.tone],
              boxShadow:
                "inset -0.35em -0.45em 0.8em rgb(31 15 27 / 0.45), inset 0.25em 0.25em 0.55em rgb(255 255 255 / 0.55), 0 22px 34px -14px rgb(31 15 27 / 0.45)",
            }}
          />
        ))}

        {/* Glass shards */}
        <span
          className="sculpture-sheen absolute top-[16%] left-[56%] h-[26%] w-[16%] border border-white/60 bg-[linear-gradient(140deg,rgb(255_255_255/0.5),rgb(216_180_226/0.16),rgb(112_58_94/0.18))] backdrop-blur-[2px]"
          style={{ transform: "translateZ(30px) rotate(-24deg) skewY(-8deg)" }}
        />
        <span
          className="sculpture-sheen absolute bottom-[15%] left-[30%] h-[15%] w-[10%] border border-white/50 bg-[linear-gradient(150deg,rgb(255_255_255/0.45),rgb(112_58_94/0.16))] backdrop-blur-[2px]"
          style={{ transform: "translateZ(-10px) rotate(18deg)", animationDelay: "-4s" }}
        />
      </div>
    </div>
  );
}
