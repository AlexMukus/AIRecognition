import { ShoppingCart, Wrench } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/lib/i18n";

export function UseCasesSection() {
  const { t } = useLanguage();
  
  const useCases = [
    {
      icon: ShoppingCart,
      titleKey: "usecases.food.title",
      descKey: "usecases.food.desc",
      benefitKeys: ["usecases.food.benefit1", "usecases.food.benefit2", "usecases.food.benefit3"]
    },
    {
      icon: Wrench,
      titleKey: "usecases.construction.title",
      descKey: "usecases.construction.desc",
      benefitKeys: ["usecases.construction.benefit1", "usecases.construction.benefit2", "usecases.construction.benefit3"]
    }
  ];

  return (
    <section className="py-16 md:py-20 lg:py-24">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            {t("usecases.title")}
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {useCases.map((useCase, index) => (
            <Card 
              key={index} 
              className="p-8 space-y-6 hover-elevate"
              data-testid={`card-usecase-${index}`}
            >
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10">
                  <useCase.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">{t(useCase.titleKey)}</h3>
              </div>
              <p className="text-muted-foreground">{t(useCase.descKey)}</p>
              <ul className="space-y-2">
                {useCase.benefitKeys.map((benefitKey, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                    <span className="text-sm text-foreground">{t(benefitKey)}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
