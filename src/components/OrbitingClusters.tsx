"use client";

import Image from "next/image";
import Link from "next/link";
import type { ClusterWithSlug } from "@/lib/clusters";

interface OrbitProps {
  items: ClusterWithSlug[];
  radius: number;
  duration: number;
  reverse?: boolean;
  size?: number;
}

function Orbit({ items, radius, duration, reverse = false, size = 52 }: OrbitProps) {
  // Same keyframes for parent and counter-child — direction is what differs.
  // This guarantees they stay perfectly in sync (no drift / desync).
  const parentDir: "normal" | "reverse" = reverse ? "reverse" : "normal";
  const childDir: "normal" | "reverse" = reverse ? "normal" : "reverse";

  return (
    <div
      className="absolute top-1/2 left-1/2"
      style={{
        width: `${radius * 2}px`,
        height: `${radius * 2}px`,
        marginLeft: `${-radius}px`,
        marginTop: `${-radius}px`,
        animation: `orbit-spin ${duration}s linear infinite`,
        animationDirection: parentDir,
      }}
    >
      <div className="absolute inset-0 rounded-full border-2 border-dotted border-brand-secondary/30" />

      {items.map((c, i) => {
        const angle = (i / items.length) * 2 * Math.PI;
        const x = Math.round(Math.cos(angle) * radius * 100) / 100;
        const y = Math.round(Math.sin(angle) * radius * 100) / 100;
        return (
          <Link
            key={c.id}
            href={`/cluster/${c.slug}`}
            aria-label={c.name}
            className="absolute group"
            style={{
              left: "50%",
              top: "50%",
              width: `${size}px`,
              height: `${size}px`,
              transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
            }}
          >
            <div
              className="w-full h-full rounded-full bg-white border border-brand-border shadow-md flex items-center justify-center overflow-hidden transition-transform group-hover:scale-110"
              style={{
                animation: `orbit-spin ${duration}s linear infinite`,
                animationDirection: childDir,
              }}
            >
              {c.logo ? (
                <Image
                  src={c.logo}
                  alt={c.name}
                  width={size}
                  height={size}
                  className="object-contain w-full h-full p-1.5"
                  unoptimized
                />
              ) : (
                <span className="text-sm font-bold text-brand-primary/60">
                  {c.name.charAt(0)}
                </span>
              )}
            </div>
          </Link>
        );
      })}
    </div>
  );
}

interface OrbitingClustersProps {
  clusters: ClusterWithSlug[];
}

export default function OrbitingClusters({ clusters }: OrbitingClustersProps) {
  const withLogo = clusters.filter((c) => c.logo);
  const inner = withLogo.slice(0, 8);
  const outer = withLogo.slice(8);

  return (
    <div className="relative h-[440px] w-full hidden lg:block">
      {/* soft background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] rounded-full opacity-25 blur-3xl pointer-events-none"
        style={{ background: "var(--gradient-brand)" }}
      />

      {/* center: Puebla state silhouette (black in light, white in dark) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 flex items-center justify-center z-10 pointer-events-none">
        <Image
          src="/clusters/puebla-silueta.png"
          alt="Estado de Puebla"
          width={96}
          height={96}
          className="object-contain drop-shadow-md dark:invert"
          priority
        />
      </div>

      <Orbit items={inner} radius={95} duration={40} size={48} />
      <Orbit items={outer} radius={185} duration={60} reverse size={56} />
    </div>
  );
}
