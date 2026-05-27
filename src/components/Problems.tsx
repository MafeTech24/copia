import { Globe, Smartphone, Inbox, MessageSquare, FileText, Link, HelpCircle, Sparkles } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import ScrollAnimation from "./ScrollAnimation";

const problems = [
  { icon: Globe, key: "problems.p1" },
  { icon: Smartphone, key: "problems.p2" },
  { icon: Inbox, key: "problems.p3" },
  { icon: MessageSquare, key: "problems.p4" },
  { icon: FileText, key: "problems.p5" },
  { icon: Link, key: "problems.p6" },
  { icon: HelpCircle, key: "problems.p7" },
  { icon: Sparkles, key: "problems.p8" },
];

const Problems = () => {
  const { t } = useLanguage();

  return (
    <section id="problemas" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Background soft glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 max-w-6xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollAnimation>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              {t("problems.title")}
            </h2>
          </ScrollAnimation>
          <ScrollAnimation delay={0.15}>
            <p className="text-muted-foreground font-sans text-base md:text-lg leading-relaxed">
              {t("problems.intro")}
            </p>
          </ScrollAnimation>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((prob, i) => (
            <ScrollAnimation key={prob.key} delay={i * 0.08}>
              <div className="card-glow bg-card/50 border border-border/80 rounded-xl p-6 h-full flex flex-col items-start hover:border-primary/30 transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 shrink-0">
                  <prob.icon className="text-primary" size={20} />
                </div>
                <p className="text-foreground/90 font-sans text-sm md:text-base leading-relaxed">
                  {t(prob.key)}
                </p>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Problems;
