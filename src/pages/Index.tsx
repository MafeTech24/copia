import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problems from "@/components/Problems";
import ValueProposition from "@/components/ValueProposition";
import NoTechRequired from "@/components/NoTechRequired";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import AboutMe from "@/components/AboutMe";
import Technologies from "@/components/Technologies";
import CTABanner from "@/components/CTABanner";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* 1. Hero Section (NO MODIFICAR) */}
      <Hero />
      
      <div className="section-divider" />
      
      {/* 2. Customer Pain Points (Dolores) */}
      <Problems />
      
      <div className="section-divider" />
      
      {/* 3. Value Proposition (Qué hago por tu negocio) */}
      <ValueProposition />
      
      <div className="section-divider" />
      
      {/* 4. Reassurance (No necesitás saber de tecnología) */}
      <NoTechRequired />
      
      <div className="section-divider" />
      
      {/* 5. Services / Pricing Packages */}
      <Services />
      
      <div className="section-divider" />
      
      {/* 6. Portfolio (Proyectos realizados) */}
      <Projects />
      
      <div className="section-divider" />
      
      {/* 7. Process (Cómo trabajamos - 5 etapas) */}
      <Process />
      
      <div className="section-divider" />
      
      {/* 8. About MafeTech (Sobre mí) */}
      <AboutMe />
      
      <div className="section-divider" />
      
      {/* 9. Backing Technologies badge group */}
      <Technologies />
      
      <div className="section-divider" />
      
      {/* 10. CTA Banner (WhatsApp) */}
      <CTABanner />
      
      <div className="section-divider" />
      
      {/* 11. Contact Details */}
      <Contact />
      
      {/* 12. Footer */}
      <Footer />
      
      {/* Floating WhatsApp float button */}
      <WhatsAppButton />
    </div>
  );
};

export default Index;
