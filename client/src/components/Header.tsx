import { Sparkles, LayoutDashboard, Home } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";
import { useLanguage } from "@/lib/i18n";

export function Header() {
  const [location, setLocation] = useLocation();
  const { t } = useLanguage();
  const isAdminPage = location === "/admin";

  const scrollToForm = () => {
    document.getElementById("waitlist-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <button 
            onClick={() => setLocation("/")}
            className="flex items-center gap-2 hover-elevate rounded-md px-2 py-1 -ml-2"
            data-testid="button-logo"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold">AI Recognition</span>
          </button>
          
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
            {isAdminPage ? (
              <Button 
                variant="ghost"
                onClick={() => setLocation("/")}
                data-testid="button-home"
              >
                <Home className="mr-2 h-4 w-4" />
                {t("header.home")}
              </Button>
            ) : (
              <>
                <Button 
                  variant="ghost"
                  onClick={() => setLocation("/admin")}
                  data-testid="button-admin"
                >
                  <LayoutDashboard className="mr-2 h-4 w-4" />
                  {t("header.admin")}
                </Button>
                <Button 
                  onClick={scrollToForm}
                  data-testid="button-header-cta"
                >
                  {t("header.join")}
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
