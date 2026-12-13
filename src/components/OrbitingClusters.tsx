"use client";

import Image from "next/image";
import type { ClusterWithSlug } from "@/lib/clusters";

function Orbit({ items, radius, size = 52 }: { items: ClusterWithSlug[]; radius: number; size?: number }) {
  return (
    <div
      aria-hidden="true"
      className="absolute top-1/2 left-1/2"
      style={{
        width: `${radius * 2}px`,
        height: `${radius * 2}px`,
        marginLeft: `${-radius}px`,
        marginTop: `${-radius}px`,
      }}
    >
      <div className="absolute inset-0 rounded-full border-2 border-dotted border-brand-secondary/30" />
      {items.map((c, i) => {
        const angle = (i / items.length) * 2 * Math.PI;
        const x = Math.round(Math.cos(angle) * radius * 100) / 100;
        const y = Math.round(Math.sin(angle) * radius * 100) / 100;
        return (
          <div
            key={c.id}
            className="absolute"
            style={{
              left: "50%",
              top: "50%",
              width: `${size}px`,
              height: `${size}px`,
              transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
            }}
          >
            <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full border border-brand-border bg-white shadow-md">
              {c.logo ? (
                <Image
                  src={c.logo}
                  alt=""
                  width={size}
                  height={size}
                  className="h-full w-full object-contain p-1.5"
                  unoptimized
                />
              ) : (
                <span className="text-sm font-bold text-brand-primary/60">{c.name.charAt(0)}</span>
              )}
            </div>
          </div>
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
        className="pointer-events-none absolute top-1/2 left-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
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

      <Orbit items={inner} radius={innerRadius} size={innerSize} />
      <Orbit items={outer} radius={outerRadius} size={outerSize} />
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
