import { Search, FileText, Layout, Zap, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import ScrollAnimation from "./ScrollAnimation";

const steps = [
  { icon: Search, num: "01", titleKey: "process.s1.title", descKey: "process.s1.desc" },
  { icon: FileText, num: "02", titleKey: "process.s2.title", descKey: "process.s2.desc" },
  { icon: Layout, num: "03", titleKey: "process.s3.title", descKey: "process.s3.desc" },
  { icon: Zap, num: "04", titleKey: "process.s4.title", descKey: "process.s4.desc" },
  { icon: CheckCircle2, num: "05", titleKey: "process.s5.title", descKey: "process.s5.desc" },
];

const Process = () => {
  const { t } = useLanguage();

  return (
    <section id="proceso" className="py-24 md:py-32 bg-background/50 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        <ScrollAnimation>
          <h2 className="text-3xl md:text-5xl font-bold text-center text-foreground mb-16 font-sans">
            {t("process.title")}
          </h2>
        </ScrollAnimation>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
          {steps.map((step, i) => (
            <ScrollAnimation key={step.num} delay={i * 0.1}>
              <div className="card-glow bg-card/40 border border-border/60 rounded-xl p-6 h-full flex flex-col items-center text-center hover:border-primary/20 transition-all duration-300">
                <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 shrink-0">
                  <step.icon className="text-primary" size={22} />
                </div>
                <span className="text-primary font-mono text-xs font-bold tracking-wider">{step.num}</span>
                <h3 className="text-base font-bold text-foreground mt-2 mb-2 font-sans">{t(step.titleKey)}</h3>
                <p className="text-muted-foreground text-xs md:text-sm font-sans leading-relaxed flex-grow">{t(step.descKey)}</p>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
