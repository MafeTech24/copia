import { ClipboardCheck, SlidersHorizontal, Milestone, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import ScrollAnimation from "./ScrollAnimation";

const bullets = [
  { icon: ClipboardCheck, key: "notech.b1" },
  { icon: SlidersHorizontal, key: "notech.b2" },
  { icon: Milestone, key: "notech.b3" },
  { icon: CheckCircle2, key: "notech.b4" },
];

const NoTechRequired = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Subtle bottom glow */}
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-primary/5 blur-[90px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 max-w-5xl relative z-10">
        <ScrollAnimation>
          <div className="relative rounded-2xl border border-border/80 bg-gradient-to-br from-card/80 to-card/30 p-8 md:p-12 overflow-hidden shadow-2xl backdrop-blur-md">
            {/* Top right decorative green circle */}
            <div className="absolute -top-16 -right-16 w-32 h-32 bg-primary/10 rounded-full blur-xl pointer-events-none" />
            
            <div className="max-w-3xl mx-auto text-center mb-12">
              <span className="text-xs font-bold font-mono tracking-widest text-primary uppercase mb-3 block">
                {t("notech.title")}
              </span>
              <h2 className="text-2xl md:text-4xl font-bold text-foreground mb-6 font-sans">
                {t("notech.title")}
              </h2>
              <p className="text-muted-foreground font-sans text-sm md:text-base leading-relaxed mb-6">
                {t("notech.desc")}
              </p>
              <p className="text-foreground/90 font-sans text-xs md:text-sm font-semibold tracking-wide bg-primary/5 border border-primary/10 rounded-lg py-2.5 px-4 inline-block">
                {t("notech.sub")}
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-4 border-t border-border/50 max-w-4xl mx-auto">
              {bullets.map((b, i) => (
                <div key={b.key} className="flex flex-col items-center text-center">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3 text-primary border border-primary/20 shrink-0">
                    <b.icon size={18} />
                  </div>
                  <span className="text-foreground font-sans text-xs md:text-sm font-semibold">
                    {t(b.key)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
};

export default NoTechRequired;
