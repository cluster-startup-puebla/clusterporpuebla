"use client";

import Image from "next/image";
import { useRef, type MouseEvent } from "react";
import { X } from "lucide-react";
import { Link } from "@/modules/cores/i18n/src/config/routing";

export type SeatRationale = {
  lead: string;
  why: string;
  close: string;
};

export type OrgPerson = {
  name: string;
  role?: string;
  clusterName?: string;
  clusterSlug?: string;
  clusterLogo?: string;
  photo?: string;
  vacant?: boolean;
  leadsMobileStack?: boolean;
  rationale?: SeatRationale;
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
  linkLogo = true,
}: {
  name: string;
  photo?: string;
  vacant?: boolean;
  featured?: boolean;
  clusterLogo?: string;
  clusterSlug?: string;
  clusterName?: string;
  linkLogo?: boolean;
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
      {clusterLogo ? (
        linkLogo && clusterSlug ? (
          <Link
            href={`/cluster/${clusterSlug}`}
            aria-label={clusterName}
            className={`absolute -right-1 -bottom-1 z-10 block overflow-hidden rounded-full border-2 border-brand-card bg-white shadow-sm ${badge}`}
          >
            <Image src={clusterLogo} alt="" fill sizes={featured ? "40px" : "32px"} className="object-contain p-0.5" />
          </Link>
        ) : (
          <span
            className={`absolute -right-1 -bottom-1 z-10 block overflow-hidden rounded-full border-2 border-brand-card bg-white shadow-sm ${badge}`}
          >
            <Image src={clusterLogo} alt="" fill sizes={featured ? "40px" : "32px"} className="object-contain p-0.5" />
          </span>
        )
      ) : null}
    </span>
  );
}

function closeOnBackdrop(event: MouseEvent<HTMLDialogElement>) {
  const dialog = event.currentTarget;
  const rect = dialog.getBoundingClientRect();
  const inside =
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom;
  if (!inside) dialog.close();
}

function OrgNode({
  person,
  featured = false,
  closeLabel,
  viewClusterLabel,
}: {
  person: OrgPerson;
  featured?: boolean;
  closeLabel: string;
  viewClusterLabel: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = person.clusterSlug ? `seat-title-${person.clusterSlug}` : undefined;
  const open = () => dialogRef.current?.showModal();

  const portrait = (
    <Portrait
      name={person.name}
      photo={person.photo}
      vacant={person.vacant}
      featured={featured}
      clusterLogo={person.clusterLogo}
      clusterSlug={person.clusterSlug}
      clusterName={person.clusterName}
      linkLogo={!person.rationale}
    />
  );

  const identity = (
    <>
      <span className={`mt-4 font-semibold text-brand-text-body group-hover:text-brand-primary ${featured ? "text-xl" : "text-base"}`}>
        {person.name}
      </span>
      {person.role ? (
        <span className="mt-1 text-xs font-semibold uppercase tracking-widest text-brand-primary">{person.role}</span>
      ) : null}
    </>
  );

  if (!person.rationale) {
    return (
      <div className="flex w-full max-w-xs flex-col items-center px-2 text-center">
        {portrait}
        {identity}
      </div>
    );
  }

  return (
    <div className="flex w-full max-w-xs flex-col items-center text-center">
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className="group flex w-full cursor-pointer flex-col items-center rounded-2xl px-2 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
      >
        {portrait}
        {identity}
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClick={closeOnBackdrop}
        className="seat-dialog"
      >
        <div className="relative px-6 py-7 sm:px-8 sm:py-8">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label={closeLabel}
            className="absolute top-4 right-4 flex size-9 cursor-pointer items-center justify-center rounded-full text-brand-text transition-colors hover:bg-brand-muted hover:text-brand-text-body focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
          {person.role ? (
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-primary">{person.role}</p>
          ) : null}
          <h2 id={titleId} className="mt-2 pr-10 text-2xl font-bold text-brand-text-body">
            {person.name}
          </h2>
          {person.clusterName ? <p className="mt-1 text-sm text-brand-text">{person.clusterName}</p> : null}
          <div className="mt-6 space-y-4 text-left text-base leading-relaxed text-brand-text">
            <p>{person.rationale.lead}</p>
            <p>{person.rationale.why}</p>
            <p className="border-l-2 border-brand-primary pl-4 font-medium text-brand-text-body">{person.rationale.close}</p>
          </div>
          {person.clusterSlug ? (
            <Link
              href={`/cluster/${person.clusterSlug}`}
              className="mt-6 inline-flex text-sm font-semibold text-brand-primary hover:text-brand-yellow"
            >
              {viewClusterLabel}
            </Link>
          ) : null}
        </div>
      </dialog>
    </div>
  );
}

export type OrgLevel = {
  people: OrgPerson[];
  featured?: boolean;
};

export function OrgChart({
  levels,
  closeLabel,
  viewClusterLabel,
}: {
  levels: OrgLevel[];
  closeLabel: string;
  viewClusterLabel: string;
}) {
  return (
    <div className="org-chart">
      {levels.map((level, index) => {
        const cols = level.people.length === 2 ? "2" : level.people.length >= 3 ? "3" : "1";
        return (
          <div key={index} className="org-chart-level">
            {index > 0 ? <span className="org-chart-stem" aria-hidden="true" /> : null}
            {level.people.length <= 1 ? (
              level.people[0] ? (
                <OrgNode
                  person={level.people[0]}
                  featured={level.featured}
                  closeLabel={closeLabel}
                  viewClusterLabel={viewClusterLabel}
                />
              ) : null
            ) : (
              <ul className="org-chart-row" data-cols={cols}>
                {level.people.map((person) => (
                  <li
                    key={person.vacant ? person.role ?? person.name : person.name}
                    className="org-chart-cell"
                    data-mobile-first={person.leadsMobileStack ? "" : undefined}
                  >
                    <span className="org-chart-stem" aria-hidden="true" />
                    <OrgNode person={person} closeLabel={closeLabel} viewClusterLabel={viewClusterLabel} />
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
