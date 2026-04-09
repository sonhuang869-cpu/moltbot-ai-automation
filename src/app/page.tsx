import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Integrations from "@/components/Integrations";
import Dashboards from "@/components/Dashboards";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Services />
      <Integrations />
      <Dashboards />
      <Contact />
      <Footer />
    </main>
  );
}
