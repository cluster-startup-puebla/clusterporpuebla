import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Collaborators from "@/components/Collaborators";
import ClustersGrid from "@/components/ClustersGrid";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Collaborators />
        <ClustersGrid />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
