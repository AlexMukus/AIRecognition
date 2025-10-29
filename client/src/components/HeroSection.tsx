import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n";

export function HeroSection() {
  const { t } = useLanguage();
  
  const scrollToForm = () => {
    document
      .getElementById("waitlist-form")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden py-16 md:py-20 lg:py-24">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                {t("hero.title")}
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl lg:text-2xl">
                {t("hero.description")}
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                onClick={scrollToForm}
                data-testid="button-hero-primary"
              >
                {t("hero.cta")}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="relative h-[400px] w-full overflow-hidden rounded-lg border bg-card lg:h-[500px]">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4 p-8">
                  <div className="mx-auto h-32 w-32 rounded-full bg-primary/10 flex items-center justify-center">
                    <div className="h-24 w-24 rounded-full bg-primary/20 flex items-center justify-center">
                      <div className="h-16 w-16 rounded-full bg-primary flex items-center justify-center">
                        <Sparkles className="h-8 w-8 text-primary-foreground" />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">
                      {t("hero.demo.camera")}
                    </p>
                    <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-3/4 bg-primary rounded-full animate-pulse" />
                    </div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {t("hero.demo.ai")}
                    </p>
                    <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-full bg-accent rounded-full" />
                    </div>
                    <p className="text-lg font-semibold text-foreground mt-4">
                      {t("hero.demo.result")}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {t("hero.demo.accuracy")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
