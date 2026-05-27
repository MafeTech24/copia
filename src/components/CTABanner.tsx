import { useLanguage } from "@/contexts/LanguageContext";
import ScrollAnimation from "./ScrollAnimation";

const CTABanner = () => {
  const { lang, t } = useLanguage();
  
  const whatsappUrl = lang === "es"
    ? "https://wa.me/543512005107?text=Hola%20Mafe%2C%20vi%20tu%20web%20y%20quiero%20hacerte%20una%20consulta%20sobre%20un%20sitio%20web%2Fautomatizaci%C3%B3n%20para%20mi%20negocio"
    : "https://wa.me/543512005107?text=Hello%20Mafe%2C%20I%20saw%20your%20website%20and%20I%20would%20like%20to%20inquire%20about%20a%20website%2Fautomation%20for%20my%20business";

  return (
    <section className="py-24 md:py-32 relative overflow-hidden bg-background">
      {/* Glow background accent */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 opacity-80" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[250px] bg-primary/10 blur-[110px] rounded-full pointer-events-none" />

      <div className="relative container mx-auto px-4 md:px-8 text-center max-w-3xl z-10">
        <ScrollAnimation>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 font-sans leading-tight">
            {t("cta.title")}
          </h2>
          <p className="text-muted-foreground font-sans text-base md:text-lg mb-10 leading-relaxed max-w-2xl mx-auto">
            {t("cta.subtitle")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href={whatsappUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-primary text-base font-sans font-semibold w-full sm:w-auto text-center"
            >
              {t("cta.btn1")}
            </a>
            <a 
              href="#proyectos" 
              className="btn-outline text-base font-sans w-full sm:w-auto text-center hover:bg-muted"
            >
              {t("cta.btn2")}
            </a>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
};

export default CTABanner;
