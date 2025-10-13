import { Sparkles, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-muted/30 py-12">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary">
                <Sparkles className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold">AI Recognition</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Инновационная система распознавания товаров на базе искусственного интеллекта для B2B-сектора.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Контакты</h3>
            <div className="space-y-2">
              <a 
                href="mailto:info@airecognition.com" 
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-email"
              >
                <Mail className="h-4 w-4" />
                info@airecognition.com
              </a>
              <a 
                href="tel:+74951234567" 
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-phone"
              >
                <Phone className="h-4 w-4" />
                +7 (495) 123-45-67
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Поддержка</h3>
            <div className="space-y-2">
              <a 
                href="#" 
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                onClick={(e) => { e.preventDefault(); console.log("Documentation clicked"); }}
                data-testid="link-docs"
              >
                Документация
              </a>
              <a 
                href="#" 
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                onClick={(e) => { e.preventDefault(); console.log("Support clicked"); }}
                data-testid="link-support"
              >
                Техподдержка
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 AI Recognition. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
}
