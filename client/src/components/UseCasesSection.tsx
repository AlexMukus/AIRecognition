import { ShoppingCart, Wrench } from "lucide-react";
import { Card } from "@/components/ui/card";

const useCases = [
  {
    icon: ShoppingCart,
    title: "Магазины продуктов питания",
    description: "Быстрое распознавание овощей, фруктов, хлебобулочных изделий и других товаров без упаковки.",
    benefits: [
      "Сокращение очередей на кассе",
      "Меньше ошибок при взвешивании",
      "Улучшенный клиентский опыт"
    ]
  },
  {
    icon: Wrench,
    title: "Магазины стройматериалов",
    description: "Точная идентификация крепежа, инструментов, материалов и комплектующих любого размера.",
    benefits: [
      "Ускорение самообслуживания",
      "Точный учет мелкого товара",
      "Снижение нагрузки на персонал"
    ]
  }
];

export function UseCasesSection() {
  return (
    <section className="py-16 md:py-20 lg:py-24">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Идеально для вашей отрасли
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Специализированные решения для разных типов бизнеса
          </p>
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
                <h3 className="text-2xl font-bold">{useCase.title}</h3>
              </div>
              <p className="text-muted-foreground">{useCase.description}</p>
              <ul className="space-y-2">
                {useCase.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                    <span className="text-sm text-foreground">{benefit}</span>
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
