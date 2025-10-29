import { Zap, Target, Puzzle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/lib/i18n";

export function BenefitsSection() {
  const { t } = useLanguage();
  
  const benefits = [
    {
      icon: Zap,
      titleKey: "benefits.speed.title",
      descKey: "benefits.speed.desc"
    },
    {
      icon: Target,
      titleKey: "benefits.accuracy.title",
      descKey: "benefits.accuracy.desc"
    },
    {
      icon: Puzzle,
      titleKey: "benefits.integration.title",
      descKey: "benefits.integration.desc"
    }
  ];

  return (
    <section className="py-16 md:py-20 lg:py-24">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            {t("benefits.title")}
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {benefits.map((benefit, index) => (
            <Card 
              key={index} 
              className="p-8 space-y-4 hover-elevate"
              data-testid={`card-benefit-${index}`}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <benefit.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold">{t(benefit.titleKey)}</h3>
              <p className="text-muted-foreground">{t(benefit.descKey)}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
