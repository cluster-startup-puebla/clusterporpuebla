import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Collaborators from "@/components/Collaborators";
import ClustersGrid from "@/components/ClustersGrid";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import { getClusters } from "@/lib/clusters";

export default async function HomePage() {
  const clusters = await getClusters();

  return (
    <>
      <Header />
      <main>
        <Hero clusters={clusters} />
        <Collaborators />
        <ClustersGrid clusters={clusters} />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
