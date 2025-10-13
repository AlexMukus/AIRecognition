import { Camera, Cpu, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Camera,
    title: "Камера фиксирует товар",
    description: "Клиент помещает товар перед камерой киоска самообслуживания"
  },
  {
    icon: Cpu,
    title: "AI анализирует изображение",
    description: "Нейросеть мгновенно определяет тип товара с точностью 99.8%"
  },
  {
    icon: CheckCircle,
    title: "Готово к оплате",
    description: "Товар автоматически добавлен в корзину, клиент продолжает покупки"
  }
];

export function HowItWorksSection() {
  return (
    <section className="py-16 md:py-20 lg:py-24 bg-muted/30">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Как это работает
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Три простых шага к быстрому обслуживанию
          </p>
        </div>

        <div className="relative">
          <div className="absolute top-20 left-0 right-0 h-0.5 bg-border hidden lg:block" />
          
          <div className="grid gap-12 md:grid-cols-3 relative">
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
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className="text-muted-foreground max-w-xs">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
