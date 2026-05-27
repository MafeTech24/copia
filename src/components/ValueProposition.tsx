import { Monitor, Target, ShoppingBag, Zap, BrainCircuit, Check } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import ScrollAnimation from "./ScrollAnimation";

const cards = [
  { 
    icon: Monitor, 
    catKey: "value.card1.category", 
    titleKey: "value.card1.title", 
    descKey: "value.card1.desc", 
    idealKey: "value.card1.ideal", 
    listTitleEs: "Ideal para:", 
    listTitleEn: "Ideal for:", 
    colsDesktop: "lg:col-span-2", 
    colsTablet: "md:col-span-1" 
  },
  { 
    icon: Target, 
    catKey: "value.card2.category", 
    titleKey: "value.card2.title", 
    descKey: "value.card2.desc", 
    idealKey: "value.card2.ideal", 
    listTitleEs: "Ideal para:", 
    listTitleEn: "Ideal for:", 
    colsDesktop: "lg:col-span-2", 
    colsTablet: "md:col-span-1" 
  },
  { 
    icon: ShoppingBag, 
    catKey: "value.card3.category", 
    titleKey: "value.card3.title", 
    descKey: "value.card3.desc", 
    idealKey: "value.card3.ideal", 
    listTitleEs: "Ideal para:", 
    listTitleEn: "Ideal for:", 
    colsDesktop: "lg:col-span-2", 
    colsTablet: "md:col-span-1" 
  },
  { 
    icon: Zap, 
    catKey: "value.card4.category", 
    titleKey: "value.card4.title", 
    descKey: "value.card4.desc", 
    idealKey: "value.card4.ideal", 
    listTitleEs: "Ejemplos:", 
    listTitleEn: "Examples:", 
    colsDesktop: "lg:col-span-3", 
    colsTablet: "md:col-span-1" 
  },
  { 
    icon: BrainCircuit, 
    catKey: "value.card5.category", 
    titleKey: "value.card5.title", 
    descKey: "value.card5.desc", 
    idealKey: "value.card5.ideal", 
    listTitleEs: "Ejemplos:", 
    listTitleEn: "Examples:", 
    colsDesktop: "lg:col-span-3", 
    colsTablet: "md:col-span-2" 
  },
];

const ValueProposition = () => {
  const { lang, t } = useLanguage();

  return (
    <section id="servicios" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Background glow elements */}
      <div className="absolute top-10 right-10 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-8 max-w-6xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollAnimation>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              {t("value.title")}
            </h2>
          </ScrollAnimation>
          <ScrollAnimation delay={0.12}>
            <p className="text-muted-foreground font-sans text-base md:text-lg leading-relaxed mb-4">
              {t("value.intro")}
            </p>
          </ScrollAnimation>
          <ScrollAnimation delay={0.2}>
            <p className="text-primary font-sans text-sm md:text-base font-medium">
              {t("value.intro2")}
            </p>
          </ScrollAnimation>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {cards.map((card, i) => (
            <ScrollAnimation 
              key={card.titleKey} 
              delay={i * 0.1} 
              className={`${card.colsTablet} ${card.colsDesktop}`}
            >
              <div className="card-glow bg-card/60 border border-border/80 rounded-xl p-6 md:p-8 h-full flex flex-col hover:border-primary/30 transition-all duration-300">
                {/* Header */}
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <card.icon className="text-primary" size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold tracking-wider text-primary font-mono uppercase bg-primary/5 px-2.5 py-0.5 rounded-full border border-primary/10">
                      {t(card.catKey)}
                    </span>
                    <h3 className="text-lg md:text-xl font-bold text-foreground mt-1 font-sans">
                      {t(card.titleKey)}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground font-sans text-sm leading-relaxed mb-6 flex-grow">
                  {t(card.descKey)}
                </p>

                {/* Bullet List */}
                <div className="pt-4 border-t border-border/50">
                  <span className="text-xs font-bold text-foreground/80 font-sans block mb-3">
                    {lang === "es" ? card.listTitleEs : card.listTitleEn}
                  </span>
                  <ul className="space-y-2">
                    {t(card.idealKey).split("|").map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-muted-foreground font-sans leading-relaxed">
                        <Check size={14} className="text-primary mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;
