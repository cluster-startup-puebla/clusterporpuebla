import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { OrgChart, Portrait, type OrgPerson } from "@/components/governance/OrgChart";
import { boardLead, boardSeats, liaison, type BoardSeat } from "@/data/governance";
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
      canonical: `/${locale}/gobernanza`,
      languages: {
        es: "/es/gobernanza",
        en: "/en/gobernanza",
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "en" ? "en_US" : "es_MX",
      title,
      description,
      url: `/${locale}/gobernanza`,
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
  const clusterName = new Map(clusters.map((cluster) => [cluster.slug, cluster.name]));

  function personFrom(seat: BoardSeat): OrgPerson {
    return {
      name: seat.vacant ? t("vacant") : seat.name,
      role: t(seat.roleKey),
      clusterName: seat.clusterSlug ? clusterName.get(seat.clusterSlug) : undefined,
      clusterSlug: seat.clusterSlug,
      photo: seat.photo,
      vacant: seat.vacant,
      leadsMobileStack: seat.leadsMobileStack,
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
              <OrgChart lead={personFrom(boardLead)} people={boardSeats.map(personFrom)} />
            </div>
          </div>
        </section>

        <section className="border-t border-brand-border">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <h2 className="text-3xl font-bold text-brand-text-body">{t("liaisonTitle")}</h2>
            <p className="mt-4 max-w-2xl text-brand-text">{t("liaisonDescription")}</p>
            <div className="mt-10 flex items-start gap-5 border-t border-brand-border py-8">
              <Portrait name={liaison.name} photo={liaison.photo} />
              <div>
                <h3 className="text-xl font-semibold text-brand-text-body">{liaison.name}</h3>
                <ul className="mt-3 flex flex-col gap-1">
                  {liaison.roleKeys.map((key) => (
                    <li key={key} className="text-sm text-brand-text">
                      {t(key)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
