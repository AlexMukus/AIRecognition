import { Card } from "@/components/ui/card";
import { useLanguage } from "@/lib/i18n";

export function StatsSection() {
  const { t } = useLanguage();
  
  const stats = [
    {
      value: "73%",
      labelKey: "stats.speed"
    },
    {
      value: "99.8%",
      labelKey: "stats.accuracy"
    },
    {
      value: "6 mo",
      labelKey: "stats.roi"
    },
    {
      value: "95%",
      labelKey: "stats.satisfaction"
    }
  ];

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-muted/30">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            {t("stats.title")}
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Card 
              key={index} 
              className="p-8 text-center space-y-2 hover-elevate"
              data-testid={`card-stat-${index}`}
            >
              <div className="text-4xl font-bold text-primary">{stat.value}</div>
              <div className="text-lg font-semibold">{t(stat.labelKey)}</div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
