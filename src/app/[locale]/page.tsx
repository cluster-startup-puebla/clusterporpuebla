import { getTranslations } from "next-intl/server";
import PageContent from "@/components/PageContent";
import type { LocalePageProps } from "@/modules/cores/i18n/src/interfaces/i18n.interface";

export default async function HomePage({ params }: LocalePageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'HomePage' });

  return <PageContent />;
}
