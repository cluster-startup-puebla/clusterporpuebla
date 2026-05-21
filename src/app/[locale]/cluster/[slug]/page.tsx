import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ArrowLeft, ExternalLink, Globe, MapPin, Phone, Mail, Link2 } from "lucide-react";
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
  if (s.includes("no constituido")) return "text-brand-primary bg-brand-primary/10";
  if (s.includes("por confirmar")) return "text-brand-secondary bg-brand-yellow/30";
  return "text-brand-accent bg-brand-accent/10";
}

function socialNetwork(url: string): string {
  const u = url.toLowerCase();
  if (u.includes("facebook.com")) return "Facebook";
  if (u.includes("instagram.com")) return "Instagram";
  if (u.includes("linkedin.com")) return "LinkedIn";
  if (u.includes("twitter.com") || u.includes("x.com")) return "Twitter / X";
  return "Web";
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
            href="/#clusters"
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
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {cluster.socials.map((s) => (
                    <li key={s}>
                      <a
                        href={toHref(s)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 text-brand-accent hover:text-brand-primary text-sm break-all group"
                      >
                        <Link2 className="w-4 h-4 flex-shrink-0" />
                        <span className="font-medium">{socialNetwork(s)}</span>
                        <span className="opacity-80 hidden sm:inline">: {socialLabel(s)}</span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                      </a>
                    </li>
                  ))}
                </ul>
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
