import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { OrgChart, type OrgPerson } from "@/components/governance/OrgChart";
import { boardLead, boardSeats, boardVice, liaison, type BoardSeat } from "@/data/governance";
import { getClusters } from "@/lib/clusters";
import type { LocalePageProps } from "@/modules/cores/i18n/src/interfaces/i18n.interface";

export async function generateMetadata({ params }: LocalePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Governance" });
  const title = t("metaTitle");
  const description = t("metaDescription");

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/consejo`,
      languages: {
        es: "/es/consejo",
        en: "/en/consejo",
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "en" ? "en_US" : "es_MX",
      title,
      description,
      url: `/${locale}/consejo`,
      siteName: "Clústeres de Puebla",
      images: [
        {
          url: "/og-ecosistema.jpg",
          width: 1200,
          height: 630,
          alt: "Consejo del Ecosistema de Clústeres de Puebla",
        },
      ],
    },
  };
}

export default async function GovernancePage({ params }: LocalePageProps) {
  const { locale } = await params;
  const [t, clusters] = await Promise.all([
    getTranslations({ locale, namespace: "Governance" }),
    getClusters(),
  ]);
  const clusterBySlug = new Map(clusters.map((cluster) => [cluster.slug, cluster]));

  function personFrom(seat: BoardSeat): OrgPerson {
    const cluster = seat.clusterSlug ? clusterBySlug.get(seat.clusterSlug) : undefined;
    const rationale = seat.rationaleKey
      ? {
          lead: t(`${seat.rationaleKey}Lead`),
          why: t(`${seat.rationaleKey}Why`),
          close: t(`${seat.rationaleKey}Close`),
        }
      : undefined;
    return {
      name: seat.vacant ? t("vacant") : seat.name,
      role: t(seat.roleKey),
      clusterName: cluster?.name,
      clusterSlug: seat.clusterSlug,
      clusterLogo: cluster?.logo || undefined,
      photo: seat.photo,
      vacant: seat.vacant,
      leadsMobileStack: seat.leadsMobileStack,
      rationale,
    };
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-brand-background">
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-primary">{t("heroEyebrow")}</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight text-brand-text-body sm:text-5xl">
            {t("heroTitle")}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-brand-text">{t("heroDescription")}</p>
        </section>

        <section className="border-t border-brand-border bg-brand-card">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
            <div className="lg:col-span-4">
              <h2 className="text-3xl font-bold text-brand-text-body">{t("boardTitle")}</h2>
              <p className="mt-4 text-brand-text">{t("boardDescription")}</p>
            </div>
            <div className="lg:col-span-8">
              <OrgChart
                closeLabel={t("seatClose")}
                viewClusterLabel={t("seatViewCluster")}
                levels={[
                  { people: [personFrom(boardLead)], featured: true },
                  { people: [personFrom(boardVice)] },
                  { people: boardSeats.map(personFrom) },
                  { people: [{ name: liaison.name, photo: liaison.photo }] },
                ]}
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
