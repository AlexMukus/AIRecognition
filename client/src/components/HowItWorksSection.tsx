import { Camera, Cpu, CheckCircle, CreditCard } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function HowItWorksSection() {
  const { t } = useLanguage();
  
  const steps = [
    {
      icon: Camera,
      titleKey: "how.step1.title",
      descKey: "how.step1.desc"
    },
    {
      icon: Cpu,
      titleKey: "how.step2.title",
      descKey: "how.step2.desc"
    },
    {
      icon: CheckCircle,
      titleKey: "how.step3.title",
      descKey: "how.step3.desc"
    },
    {
      icon: CreditCard,
      titleKey: "how.step4.title",
      descKey: "how.step4.desc"
    }
  ];

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-muted/30">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            {t("how.title")}
          </h2>
        </div>

        <div className="relative">
          <div className="absolute top-20 left-0 right-0 h-0.5 bg-border hidden lg:block" />
          
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 relative">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center space-y-4">
                <div className="relative">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <step.icon className="h-8 w-8" />
                  </div>
                  <div className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground text-sm font-bold">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-xl font-bold">{t(step.titleKey)}</h3>
                <p className="text-muted-foreground max-w-xs">{t(step.descKey)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
