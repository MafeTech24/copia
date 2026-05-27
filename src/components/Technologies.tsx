import { useLanguage } from "@/contexts/LanguageContext";
import ScrollAnimation from "./ScrollAnimation";

const techList = [
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Supabase",
  "n8n",
  "APIs",
  "Webhooks",
  "Google Sheets",
  "Google Workspace",
  "Gemini AI",
  "Vercel"
];

const Technologies = () => {
  const { t } = useLanguage();

  return (
    <section className="py-16 md:py-20 bg-background relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute bottom-0 right-10 w-[200px] h-[200px] bg-primary/5 blur-[80px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 max-w-4xl relative z-10 text-center">
        <ScrollAnimation>
          <h3 className="text-xl md:text-2xl font-bold text-foreground mb-4 font-sans">
            {t("tech.title")}
          </h3>
          <p className="text-muted-foreground font-sans text-xs md:text-sm max-w-xl mx-auto mb-8 leading-relaxed">
            {t("tech.desc")}
          </p>
        </ScrollAnimation>

        <ScrollAnimation delay={0.1}>
          <div className="flex flex-wrap justify-center gap-2.5 max-w-2xl mx-auto mb-10">
            {techList.map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono bg-card/60 hover:bg-card border border-border/80 hover:border-primary/30 text-foreground/80 px-3.5 py-1.5 rounded-lg transition-all duration-300 shadow-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </ScrollAnimation>

        <ScrollAnimation delay={0.2}>
          <p className="text-primary font-sans text-xs md:text-sm font-semibold italic bg-primary/5 border border-primary/10 rounded-lg py-3 px-6 inline-block max-w-lg">
            {t("tech.footer")}
          </p>
        </ScrollAnimation>
      </div>
    </section>
  );
};

export default Technologies;
