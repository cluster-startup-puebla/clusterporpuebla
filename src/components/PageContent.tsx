import Header from "@/components/Header";
import HomeExperience from "@/components/HomeExperience";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { getClusters } from "@/lib/clusters";

export default async function HomePage() {
  const clusters = await getClusters();

  return (
    <>
      <Header />
      <HomeExperience clusters={clusters} />
      <ContactSection />
      <Footer />
    </>
  );
}
