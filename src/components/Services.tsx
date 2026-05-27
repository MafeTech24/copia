import { Check, Star } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import ScrollAnimation from "./ScrollAnimation";

const Services = () => {
  const { lang, t } = useLanguage();

  const packages = [
    { nameKey: "services.p1.name", descKey: "services.p1.desc", itemsKey: "services.p1.items", featured: false },
    { nameKey: "services.p2.name", descKey: "services.p2.desc", itemsKey: "services.p2.items", featured: true },
    { nameKey: "services.p3.name", descKey: "services.p3.desc", itemsKey: "services.p3.items", featured: false },
  ];

  const whatsappUrl = lang === "es"
    ? "https://wa.me/543512005107?text=Hola%20Mafe%2C%20me%20interesa%20saber%20m%C3%A1s%20sobre%20tus%20planes%20y%20servicios"
    : "https://wa.me/543512005107?text=Hello%20Mafe%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services%20and%20plans";

  return (
    <section id="planes" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Background soft lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[130px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 max-w-6xl relative z-10">
        <ScrollAnimation>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold font-mono tracking-widest text-primary uppercase mb-3 block">
              {t("services.title")}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              {t("services.title")}
            </h2>
            <p className="text-muted-foreground font-sans text-sm md:text-base leading-relaxed">
              {t("services.subtitle")}
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {packages.map((pkg, i) => (
            <ScrollAnimation key={pkg.nameKey} delay={i * 0.12} className="h-full">
              <div
                className={`relative card-glow rounded-xl p-8 h-full flex flex-col justify-between ${
                  pkg.featured
                    ? "bg-card border-2 border-primary shadow-[0_0_40px_hsl(165_100%_42%/0.1)]"
                    : "bg-card border border-border"
                }`}
              >
                {pkg.featured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground text-xs font-bold font-sans px-4 py-1 rounded-full shadow-lg">
                      <Star size={12} className="fill-current" /> {t("services.popular")}
                    </span>
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3 font-sans">
                    {t(pkg.nameKey)}
                  </h3>
                  
                  <p className="text-muted-foreground font-sans text-sm leading-relaxed mb-6">
                    {t(pkg.descKey)}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {t(pkg.itemsKey)
                      .split("|")
                      .map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-xs md:text-sm text-muted-foreground font-sans leading-relaxed">
                          <Check size={16} className="text-primary mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                  </ul>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-center font-sans font-semibold py-3 px-5 rounded-lg transition-all duration-300 ${
                    pkg.featured 
                      ? "btn-primary hover:scale-[1.02]" 
                      : "btn-outline hover:bg-muted"
                  }`}
                >
                  {t("services.consult")}
                </a>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
