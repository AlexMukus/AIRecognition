import { X, Check } from "lucide-react";
import { Card } from "@/components/ui/card";

export function ProblemSolutionSection() {
  return (
    <section className="py-16 md:py-20 lg:py-24 bg-muted/30">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Проблема vs Решение
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Сравните традиционный подход с нашей AI-технологией
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <Card className="p-8 space-y-6 hover-elevate">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-destructive/10">
                <X className="h-6 w-6 text-destructive" />
              </div>
              <h3 className="text-2xl font-bold">Традиционный метод</h3>
            </div>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <X className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                <span className="text-muted-foreground">Долгое ожидание в очередях</span>
              </li>
              <li className="flex gap-3">
                <X className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                <span className="text-muted-foreground">Ручное сканирование каждого штрихкода</span>
              </li>
              <li className="flex gap-3">
                <X className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                <span className="text-muted-foreground">Ошибки при идентификации товаров</span>
              </li>
              <li className="flex gap-3">
                <X className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                <span className="text-muted-foreground">Потеря времени персонала и клиентов</span>
              </li>
            </ul>
          </Card>

          <Card className="p-8 space-y-6 border-primary/20 hover-elevate">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
                <Check className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-2xl font-bold">Наше AI-решение</h3>
            </div>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <span className="text-foreground">Мгновенное распознавание товаров</span>
              </li>
              <li className="flex gap-3">
                <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <span className="text-foreground">Автоматическая идентификация без штрихкодов</span>
              </li>
              <li className="flex gap-3">
                <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <span className="text-foreground">99.8% точность распознавания</span>
              </li>
              <li className="flex gap-3">
                <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <span className="text-foreground">Экономия времени на 73%</span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
}
