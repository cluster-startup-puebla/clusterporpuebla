import { notFound } from "next/navigation";
import Image from "next/image";
import { Link } from "@/modules/cores/i18n/src/config/routing";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ArrowLeft, ExternalLink, Globe, MapPin, Phone, Mail } from "lucide-react";
import type { Locale } from "@/modules/cores/i18n/src/interfaces/i18n.interface";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getClusterBySlug, getClusters } from "@/lib/clusters";

interface ClusterDetailPageProps {
  params: Promise<{ locale: Locale; slug: string }>;
}

export async function generateStaticParams() {
  const clusters = await getClusters();
  return clusters.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: ClusterDetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const cluster = await getClusterBySlug(slug);
  const tMeta = await getTranslations({ locale, namespace: "Meta" });

  if (!cluster) {
    return { title: tMeta("notFoundTitle") };
  }

  const title = cluster.name;
  const description = cluster.legalName
    ? tMeta("clusterDescriptionWithLegal", { legalName: cluster.legalName })
    : tMeta("clusterDescription", { name: cluster.name });
  const image = cluster.logo || "/logo-clusters-puebla.jpg";
  const canonicalPath = `/${locale}/cluster/${cluster.slug}`;

  return {
    title,
    description,
    keywords: [
      cluster.name,
      cluster.legalName,
      "clúster",
      "Puebla",
      "ecosistema empresarial",
      "directorio Puebla",
    ].filter(Boolean) as string[],
    alternates: {
      canonical: canonicalPath,
      languages: {
        es: `/es/cluster/${cluster.slug}`,
        en: `/en/cluster/${cluster.slug}`,
      },
    },
    openGraph: {
      type: "profile",
      locale: locale === "en" ? "en_US" : "es_MX",
      title,
      description,
      url: canonicalPath,
      siteName: "Clústeres de Puebla",
      images: [
        {
          url: image,
          width: 1200,
          height: 1200,
          alt: cluster.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

function toHref(value: string): string {
  if (!value) return "";
  if (/^https?:\/\//i.test(value)) return value;
  return `https://${value}`;
}

function statusClasses(status: string): string {
  const s = status.toLowerCase();
  if (s.includes("inactivo") || s.includes("independiente") || s.includes("no constituido")) {
    return "text-brand-secondary bg-brand-primary/15";
  }
  if (s.includes("en proceso") || s.includes("subclúster") || s.includes("por confirmar")) {
    return "text-brand-secondary bg-brand-yellow/30";
  }
  return "text-brand-accent bg-brand-accent/10";
}

type SocialKind = "facebook" | "instagram" | "linkedin" | "x" | "web";

function socialKind(url: string): SocialKind {
  const u = url.toLowerCase();
  if (u.includes("facebook.com") || u.includes("fb.com")) return "facebook";
  if (u.includes("instagram.com")) return "instagram";
  if (u.includes("linkedin.com")) return "linkedin";
  if (u.includes("twitter.com") || u.includes("x.com")) return "x";
  return "web";
}

const socialName: Record<SocialKind, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  x: "X",
  web: "Web",
};

function SocialLogo({ kind }: { kind: SocialKind }) {
  const common = { viewBox: "0 0 24 24", className: "w-5 h-5", "aria-hidden": true as const };
  if (kind === "facebook") {
    return (
      <svg {...common} fill="#1877F2">
        <path d="M24 12.073C24 5.446 18.627 0 12 0S0 5.446 0 12.073c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    );
  }
  if (kind === "instagram") {
    return (
      <svg {...common}>
        <defs>
          <radialGradient id="ig" cx="30%" cy="107%" r="150%">
            <stop offset="0%" stopColor="#fdf497" />
            <stop offset="5%" stopColor="#fdf497" />
            <stop offset="45%" stopColor="#fd5949" />
            <stop offset="60%" stopColor="#d6249f" />
            <stop offset="90%" stopColor="#285AEB" />
          </radialGradient>
        </defs>
        <path
          fill="url(#ig)"
          d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"
        />
      </svg>
    );
  }
  if (kind === "linkedin") {
    return (
      <svg {...common} fill="#0A66C2">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 114.126 0 2.063 2.063 0 01-2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    );
  }
  if (kind === "x") {
    return (
      <svg {...common} fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }
  return <Globe className="w-5 h-5" aria-hidden />;
}

function socialLabel(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "");
}

export default async function ClusterDetailPage({ params }: ClusterDetailPageProps) {
  const { locale, slug } = await params;
  const cluster = await getClusterBySlug(slug);

  if (!cluster) notFound();

  const t = await getTranslations({ locale, namespace: "ClusterDetail" });
  const tStatus = await getTranslations({ locale, namespace: "Status" });
  const tRoles = await getTranslations({ locale, namespace: "ContactRoles" });
  const empty = t("empty");
  const tx = (translator: (k: never) => string, value: string) => {
    try {
      return translator(value as never);
    } catch {
      return value;
    }
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-brand-background py-6 sm:py-16">
        <div className="max-w-5xl mx-auto sm:px-6 lg:px-8">
          <Link
            href={`/#${cluster.slug}`}
            className="text-brand-secondary hover:text-brand-primary text-sm font-medium mb-6 inline-flex items-center gap-1 px-4 sm:px-0"
          >
            <ArrowLeft className="w-4 h-4" />
            {t("back")}
          </Link>

          <div className="sm:bg-brand-card sm:rounded-3xl sm:border sm:border-brand-border sm:shadow-sm sm:overflow-hidden">
            {/* Header */}
            <div className="p-4 sm:p-8 md:p-12 flex flex-col md:flex-row gap-8 items-start">
              <div className="w-32 h-32 md:w-40 md:h-40 relative flex-shrink-0 bg-white rounded-2xl flex items-center justify-center border border-brand-border">
                {cluster.logo ? (
                  <Image
                    src={cluster.logo}
                    alt={cluster.name}
                    fill
                    className="object-contain p-4"
                    unoptimized
                  />
                ) : (
                  <span className="text-5xl font-bold text-brand-primary/40">
                    {cluster.name.charAt(0)}
                  </span>
                )}
              </div>

              <div className="flex-1">
                <span className={`inline-block text-xs font-bold px-2 py-1 rounded-md mb-3 ${statusClasses(cluster.status)}`}>
                  {tx(tStatus, cluster.status)}
                </span>
                <h1 className="text-3xl md:text-4xl font-bold text-brand-text-body mb-2">
                  {cluster.name}
                </h1>
                <p className="text-brand-text text-sm md:text-base mb-4">{cluster.legalName}</p>

                {cluster.website && (
                  <a
                    href={toHref(cluster.website)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-accent hover:text-brand-primary text-sm font-medium inline-flex items-center gap-1.5 break-all"
                  >
                    <Globe className="w-4 h-4" />
                    {socialLabel(cluster.website)}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>

            {/* Información general */}
            <div className="border-t border-brand-border p-4 sm:p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xs uppercase tracking-wide text-brand-text mb-2 inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  {t("address")}
                </h3>
                <p className="text-brand-text-body text-sm">{cluster.address || empty}</p>
              </div>

              <div>
                <h3 className="text-xs uppercase tracking-wide text-brand-text mb-2">{t("legalName")}</h3>
                <p className="text-brand-text-body text-sm">{cluster.legalName || empty}</p>
              </div>
            </div>

            {/* Socials */}
            <div className="border-t border-brand-border p-4 sm:p-8 md:p-12">
              <h3 className="text-xs uppercase tracking-wide text-brand-text mb-4">{t("socials")}</h3>
              {cluster.socials.length > 0 ? (
                <div className="flex flex-wrap gap-3">
                  {cluster.socials.map((s) => {
                    const kind = socialKind(s);
                    return (
                      <a
                        key={s}
                        href={toHref(s)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={socialName[kind]}
                        title={socialName[kind]}
                        className="w-11 h-11 rounded-full bg-white border border-brand-border flex items-center justify-center hover:border-brand-primary transition-colors"
                      >
                        <SocialLogo kind={kind} />
                      </a>
                    );
                  })}
                </div>
              ) : (
                <p className="text-brand-text-body text-sm">{empty}</p>
              )}
            </div>

            {/* Contacts */}
            <div className="border-t border-brand-border p-4 sm:p-8 md:p-12">
              <h3 className="text-xs uppercase tracking-wide text-brand-text mb-4">{t("contacts")}</h3>
              {cluster.contacts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {cluster.contacts.map((c, i) => (
                    <div
                      key={i}
                      className="bg-brand-muted rounded-2xl p-5 border border-brand-border space-y-3"
                    >
                      <div>
                        <div className="text-xs font-semibold text-brand-primary uppercase tracking-wide mb-1">
                          {c.role ? tx(tRoles, c.role) : empty}
                        </div>
                        <div className="text-brand-text-body font-bold">{c.name || empty}</div>
                      </div>

                      {c.phone && (
                        <a
                          href={`tel:${c.phone.replace(/\s/g, "")}`}
                          className="flex items-center gap-2 text-brand-text hover:text-brand-primary text-sm"
                        >
                          <Phone className="w-4 h-4 flex-shrink-0" />
                          <span>{c.phone}</span>
                        </a>
                      )}

                      {c.email && (
                        <a
                          href={`mailto:${c.email}`}
                          className="flex items-center gap-2 text-brand-text hover:text-brand-primary text-sm break-all"
                        >
                          <Mail className="w-4 h-4 flex-shrink-0" />
                          <span>{c.email}</span>
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-brand-text-body text-sm">{empty}</p>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
