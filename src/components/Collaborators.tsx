"use client";

import { useTranslations } from "next-intl";

type Mark = {
  src: string;
  negative?: string;
  alt: string;
  href: string;
  width: number;
  height: number;
};

const marks: Mark[] = [
  {
    src: "/aliados/logo-estado.svg",
    negative: "/aliados/logo-estado-negativo.svg",
    alt: "Gobierno del Estado de Puebla",
    href: "https://www.puebla.gob.mx/",
    width: 301,
    height: 126,
  },
  {
    src: "/aliados/logo-sedetra.png",
    alt: "Secretaría de Desarrollo Económico y Trabajo",
    href: "https://sedetra.puebla.gob.mx/",
    width: 1106,
    height: 253,
  },
  {
    src: "/aliados/logo-cinco-de-mayo.png",
    negative: "/aliados/logo-cinco-de-mayo-negativo.png",
    alt: "Puebla Cinco de Mayo",
    href: "https://www.puebla.gob.mx/",
    width: 333,
    height: 252,
  },
];

/** Wide wordmarks shrink and stacked marks grow so the lockup shares one visual weight. */
function opticalHeight(width: number, height: number, target = 48) {
  const aspect = width / Math.max(height, 1);
  const px = target * Math.sqrt(2.4 / aspect);
  return Math.round(Math.min(target * 1.55, Math.max(target * 0.78, px)));
}

export default function Collaborators() {
  const t = useTranslations("Collaborators");

  return (
    <section id="directory" className="relative z-10 border-y border-brand-border bg-brand-card py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-center gap-5 px-4 sm:px-6 md:flex-row md:gap-10 lg:px-8">
        <p className="shrink-0 text-xs font-semibold uppercase tracking-widest text-brand-text">
          {t("sectionSubtitle") || "Con el apoyo de"}
        </p>
        <ul className="flex min-w-0 flex-nowrap items-center justify-center [--gov:0.62] sm:[--gov:0.82] md:[--gov:1]">
          {marks.map((mark, index) => (
            <li key={mark.src} className="flex shrink-0 items-center">
              <a
                href={mark.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={mark.alt}
                className="inline-flex items-center"
              >
                <LockupMark mark={mark} />
              </a>
              {index < marks.length - 1 ? (
                <span aria-hidden className="mx-2 h-7 w-px shrink-0 bg-brand-secondary/40 sm:mx-3 md:h-8" />
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function LockupMark({ mark }: { mark: Mark }) {
  const style = { height: `calc(${opticalHeight(mark.width, mark.height)}px * var(--gov))` };
  const frame = "w-auto max-w-none object-contain";

  if (mark.negative) {
    return (
      <>
        <img src={mark.src} alt="" className={`${frame} dark:hidden`} style={style} />
        <img src={mark.negative} alt="" className={`${frame} hidden dark:block`} style={style} />
      </>
    );
  }

  return <img src={mark.src} alt="" className={`${frame} dark:brightness-0 dark:invert`} style={style} />;
}
