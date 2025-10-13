import { Card } from "@/components/ui/card";

const stats = [
  {
    value: "73%",
    label: "Быстрее обслуживание",
    description: "по сравнению со сканированием"
  },
  {
    value: "99.8%",
    label: "Точность",
    description: "распознавания товаров"
  },
  {
    value: "50+",
    label: "B2B клиентов",
    description: "используют нашу систему"
  },
  {
    value: "24/7",
    label: "Поддержка",
    description: "техническая помощь"
  }
];

export function StatsSection() {
  return (
    <section className="py-16 md:py-20 lg:py-24 bg-muted/30">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Card 
              key={index} 
              className="p-8 text-center space-y-2 hover-elevate"
              data-testid={`card-stat-${index}`}
            >
              <div className="text-4xl font-bold text-primary">{stat.value}</div>
              <div className="text-lg font-semibold">{stat.label}</div>
              <div className="text-sm text-muted-foreground">{stat.description}</div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
