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

interface VariantProps {
  inner: ClusterWithSlug[];
  outer: ClusterWithSlug[];
  containerHeight: number;
  silhouette: number;
  glow: number;
  innerRadius: number;
  innerSize: number;
  outerRadius: number;
  outerSize: number;
  className: string;
}

function OrbitVariant({
  inner,
  outer,
  containerHeight,
  silhouette,
  glow,
  innerRadius,
  innerSize,
  outerRadius,
  outerSize,
  className,
}: VariantProps) {
  return (
    <div
      className={`relative w-full ${className}`}
      style={{ height: `${containerHeight}px` }}
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl pointer-events-none"
        style={{ width: `${glow}px`, height: `${glow}px`, background: "var(--gradient-brand)" }}
      />

      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center z-10 pointer-events-none"
        style={{ width: `${silhouette}px`, height: `${silhouette}px` }}
      >
        <Image
          src="/clusters/puebla-silueta.png"
          alt="Estado de Puebla"
          width={silhouette}
          height={silhouette}
          className="object-contain drop-shadow-md dark:invert"
          priority
        />
      </div>

      <Orbit items={inner} radius={innerRadius} duration={40} size={innerSize} />
      <Orbit items={outer} radius={outerRadius} duration={60} reverse size={outerSize} />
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
    <>
      {/* Mobile / tablet — compact */}
      <OrbitVariant
        className="lg:hidden mx-auto"
        inner={inner}
        outer={outer}
        containerHeight={340}
        silhouette={64}
        glow={260}
        innerRadius={68}
        innerSize={36}
        outerRadius={140}
        outerSize={42}
      />

      {/* Desktop — full size */}
      <OrbitVariant
        className="hidden lg:block"
        inner={inner}
        outer={outer}
        containerHeight={440}
        silhouette={96}
        glow={360}
        innerRadius={95}
        innerSize={48}
        outerRadius={185}
        outerSize={56}
      />
    </>
  );
}
