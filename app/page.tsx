import Header from "@/components/Header";
import Hero from "@/components/Hero";
import BrandsCarousel from "@/components/BrandsCarousel";
import Testimonials from "@/components/Testimonials";
import WhyChooseUs from "@/components/WhyChooseUs";
import Credibility from "@/components/Credibility";
import Prevention from "@/components/Prevention";
import Footer from "@/components/Footer";
import Features from "@/components/Features";
import Portfolio from "@/components/Portfolio/Portfolio";
import Numbers from "@/components/Numbers";
import FAQ from "@/components/FAQ";
import DiagnosticoChamada from "@/components/DiagnosticoChamada";
import Planos from "@/components/Planos";
import PlanosSiteExistente from "@/components/PlanosSiteExistente";
import SobMedida from "@/components/SobMedida";
import QualidadeSite from "@/components/QualidadeSite";
import ChamadaFinal from "@/components/ChamadaFinal";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="portrait:overflow-x-hidden">              
        <Hero />
        <WhyChooseUs />                 
        <Features />          
        <Credibility />
        <Prevention />
        <Portfolio />
        <Numbers />                         
        <Testimonials />
        <DiagnosticoChamada />
        <Planos soSiteNovo />
        <PlanosSiteExistente />
        <SobMedida />
        <QualidadeSite />
        <FAQ />
        <BrandsCarousel /> 
        <ChamadaFinal />
      </main>      
      <Footer />
    </div>
  );
}

