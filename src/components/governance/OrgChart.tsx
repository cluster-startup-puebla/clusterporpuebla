import Image from "next/image";
import { Link } from "@/modules/cores/i18n/src/config/routing";

export type OrgPerson = {
  name: string;
  role: string;
  clusterName?: string;
  clusterSlug?: string;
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
}: {
  name: string;
  photo?: string;
  vacant?: boolean;
  featured?: boolean;
}) {
  const box = featured ? "size-24" : "size-16";

  if (vacant || !photo) {
    return (
      <span
        className={`flex items-center justify-center rounded-full border border-dashed border-brand-border bg-white font-semibold text-[#011F21] ${box} ${featured ? "text-xl" : "text-sm"}`}
        aria-hidden="true"
      >
        {vacant ? "—" : initials(name)}
      </span>
    );
  }

  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-full border border-brand-primary/50 bg-white ${box}`}>
      <Image src={photo} alt="" fill sizes={featured ? "96px" : "64px"} className="object-cover" />
    </span>
  );
}

function OrgNode({ person, featured = false }: { person: OrgPerson; featured?: boolean }) {
  return (
    <div className="flex w-full max-w-xs flex-col items-center px-2 text-center">
      <Portrait name={person.name} photo={person.photo} vacant={person.vacant} featured={featured} />
      <span className={`mt-4 font-semibold text-brand-text-body ${featured ? "text-xl" : "text-base"}`}>
        {person.name}
      </span>
      <span className="mt-1 text-xs font-semibold uppercase tracking-widest text-brand-primary">{person.role}</span>
      {person.clusterName && person.clusterSlug ? (
        <Link
          href={`/cluster/${person.clusterSlug}`}
          className="mt-2 max-w-[16rem] text-sm text-brand-text underline-offset-2 hover:text-brand-primary hover:underline"
        >
          {person.clusterName}
        </Link>
      ) : null}
    </div>
  );
}

export function OrgChart({ lead, people }: { lead: OrgPerson; people: OrgPerson[] }) {
  const cols = people.length === 2 ? "2" : people.length >= 3 ? "3" : "1";

  return (
    <div className="org-chart">
      <OrgNode person={lead} featured />
      {people.length > 0 ? <span className="org-chart-stem" aria-hidden="true" /> : null}
      {people.length > 0 ? (
        <ul className="org-chart-row" data-cols={cols}>
          {people.map((person) => (
            <li
              key={person.vacant ? person.role : person.name}
              className="org-chart-cell"
              data-mobile-first={person.leadsMobileStack ? "" : undefined}
            >
              <span className="org-chart-stem" aria-hidden="true" />
              <OrgNode person={person} />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
