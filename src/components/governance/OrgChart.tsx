import Image from "next/image";
import { Link } from "@/modules/cores/i18n/src/config/routing";

export type OrgPerson = {
  name: string;
  role?: string;
  clusterName?: string;
  clusterSlug?: string;
  clusterLogo?: string;
  photo?: string;
  vacant?: boolean;
  leadsMobileStack?: boolean;
};

export function initials(name: string): string {
  const words = name
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .split(/\s+/)
    .filter(Boolean);
  const first = words[0]?.[0] ?? "";
  const last = words.length > 1 ? words[words.length - 1]?.[0] ?? "" : "";
  return (first + last).toUpperCase();
}

export function Portrait({
  name,
  photo,
  vacant = false,
  featured = false,
  clusterLogo,
  clusterSlug,
  clusterName,
}: {
  name: string;
  photo?: string;
  vacant?: boolean;
  featured?: boolean;
  clusterLogo?: string;
  clusterSlug?: string;
  clusterName?: string;
}) {
  const box = featured ? "size-24" : "size-16";
  const badge = featured ? "size-10" : "size-8";

  const face =
    vacant || !photo ? (
      <span
        className={`flex items-center justify-center rounded-full border border-dashed border-brand-border bg-white font-semibold text-[#011F21] ${box} ${featured ? "text-xl" : "text-sm"}`}
        aria-hidden="true"
      >
        {vacant ? "—" : initials(name)}
      </span>
    ) : (
      <span className={`relative block shrink-0 overflow-hidden rounded-full border border-brand-primary/50 bg-white ${box}`}>
        <Image src={photo} alt="" fill sizes={featured ? "96px" : "64px"} className="object-cover" />
      </span>
    );

  return (
    <span className="relative inline-flex">
      {face}
      {clusterLogo && clusterSlug ? (
        <Link
          href={`/cluster/${clusterSlug}`}
          aria-label={clusterName}
          className={`absolute -right-1 -bottom-1 z-10 block overflow-hidden rounded-full border-2 border-brand-card bg-white shadow-sm ${badge}`}
        >
          <Image src={clusterLogo} alt="" fill sizes={featured ? "40px" : "32px"} className="object-contain p-0.5" />
        </Link>
      ) : null}
    </span>
  );
}

function OrgNode({ person, featured = false }: { person: OrgPerson; featured?: boolean }) {
  return (
    <div className="flex w-full max-w-xs flex-col items-center px-2 text-center">
      <Portrait
        name={person.name}
        photo={person.photo}
        vacant={person.vacant}
        featured={featured}
        clusterLogo={person.clusterLogo}
        clusterSlug={person.clusterSlug}
        clusterName={person.clusterName}
      />
      <span className={`mt-4 font-semibold text-brand-text-body ${featured ? "text-xl" : "text-base"}`}>
        {person.name}
      </span>
      {person.role ? (
        <span className="mt-1 text-xs font-semibold uppercase tracking-widest text-brand-primary">{person.role}</span>
      ) : null}
    </div>
  );
}

export type OrgLevel = {
  people: OrgPerson[];
  featured?: boolean;
};

export function OrgChart({ levels }: { levels: OrgLevel[] }) {
  return (
    <div className="org-chart">
      {levels.map((level, index) => {
        const cols = level.people.length === 2 ? "2" : level.people.length >= 3 ? "3" : "1";
        return (
          <div key={index} className="org-chart-level">
            {index > 0 ? <span className="org-chart-stem" aria-hidden="true" /> : null}
            {level.people.length <= 1 ? (
              level.people[0] ? <OrgNode person={level.people[0]} featured={level.featured} /> : null
            ) : (
              <ul className="org-chart-row" data-cols={cols}>
                {level.people.map((person) => (
                  <li
                    key={person.vacant ? person.role ?? person.name : person.name}
                    className="org-chart-cell"
                    data-mobile-first={person.leadsMobileStack ? "" : undefined}
                  >
                    <span className="org-chart-stem" aria-hidden="true" />
                    <OrgNode person={person} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}
