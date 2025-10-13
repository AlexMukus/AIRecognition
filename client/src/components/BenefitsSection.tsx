import { Zap, Target, Puzzle } from "lucide-react";
import { Card } from "@/components/ui/card";

const benefits = [
  {
    icon: Zap,
    title: "Экономия времени",
    description: "Сократите время обслуживания на 73% благодаря мгновенному распознаванию товаров без сканирования штрихкодов."
  },
  {
    icon: Target,
    title: "Высокая точность",
    description: "99.8% точность распознавания с использованием передовых алгоритмов компьютерного зрения и машинного обучения."
  },
  {
    icon: Puzzle,
    title: "Простая интеграция",
    description: "Легко интегрируется с вашей существующей системой учета и киосками самообслуживания за считанные дни."
  }
];

export function BenefitsSection() {
  return (
    <section className="py-16 md:py-20 lg:py-24">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Ключевые преимущества
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Почему B2B-компании выбирают нашу систему
          </p>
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
              <h3 className="text-xl font-bold">{benefit.title}</h3>
              <p className="text-muted-foreground">{benefit.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
