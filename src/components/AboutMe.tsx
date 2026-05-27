import { Target, MessageSquare, Cpu, FileText, Linkedin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import ScrollAnimation from "./ScrollAnimation";

const bullets = [
  { icon: Target, titleKey: "about.b1.title", descKey: "about.b1.desc" },
  { icon: MessageSquare, titleKey: "about.b2.title", descKey: "about.b2.desc" },
  { icon: Cpu, titleKey: "about.b3.title", descKey: "about.b3.desc" },
  { icon: FileText, titleKey: "about.b4.title", descKey: "about.b4.desc" },
];

const AboutMe = () => {
  const { t } = useLanguage();

  return (
    <section id="sobre-mafetech" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-10 w-[250px] h-[250px] bg-primary/5 blur-[80px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 max-w-6xl relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <ScrollAnimation>
            <div>
              <p className="label-caps mb-4 uppercase tracking-widest text-primary font-mono text-xs font-bold">
                {t("about.label")}
              </p>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-3 font-sans">
                {t("about.subtitle")}
              </h2>
              <p className="text-primary font-sans text-sm md:text-base font-semibold mb-6">
                {t("about.role")}
              </p>
              
              <div className="space-y-4 text-muted-foreground font-sans text-sm md:text-base leading-relaxed mb-8">
                <p>{t("about.p1")}</p>
                <p>{t("about.p2")}</p>
                <p>{t("about.p3")}</p>
              </div>

              <div className="space-y-5 mb-8">
                {bullets.map((b) => (
                  <div key={b.titleKey} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5 text-primary">
                      <b.icon size={18} />
                    </div>
                    <div>
                      <h4 className="text-foreground font-sans text-sm md:text-base font-bold mb-1">
                        {t(b.titleKey)}
                      </h4>
                      <p className="text-muted-foreground font-sans text-xs md:text-sm leading-relaxed">
                        {t(b.descKey)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-4 items-center">
                <span className="text-xs text-muted-foreground font-sans uppercase tracking-wider">María Fernanda Moreno:</span>
                <a 
                  href="https://www.linkedin.com/in/mafetechdev/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors" 
                  aria-label="LinkedIn"
                >
                  <Linkedin size={16} />
                </a>
              </div>
            </div>
          </ScrollAnimation>

          <ScrollAnimation delay={0.2} className="sticky top-8 flex justify-center">
            <div className="relative max-w-[85%] md:max-w-none rounded-2xl overflow-hidden border border-border/80 group">
              <img 
                src="/mafe-moreno.png" 
                alt="María Fernanda Moreno — MafeTech" 
                className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent pointer-events-none" />
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
