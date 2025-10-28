import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useEffect } from "react";
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import { Download, Users, Mail, Building2, LogOut } from "lucide-react";
import type { LeadAPI } from "@shared/schema";
import { Header } from "@/components/Header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

const businessTypeLabels: Record<string, string> = {
  food: "Продукты питания",
  construction: "Стройматериалы",
  other: "Другое"
};

export default function Admin() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  // Check authentication
  const { data: session, isLoading: sessionLoading } = useQuery<{ isAdmin: boolean }>({
    queryKey: ["/api/admin/session"],
    retry: false,
  });

  useEffect(() => {
    if (!sessionLoading && !session?.isAdmin) {
      setLocation("/admin/login");
    }
  }, [session, sessionLoading, setLocation]);

  const { data: leads, isLoading } = useQuery<LeadAPI[]>({
    queryKey: ["/api/leads"],
    enabled: !!session?.isAdmin,
  });

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      toast({
        title: "Выход выполнен",
        description: "Вы вышли из системы",
      });
      setLocation("/admin/login");
    } catch (error) {
      toast({
        title: "Ошибка",
        description: "Не удалось выполнить выход",
        variant: "destructive",
      });
    }
  };

  if (sessionLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Загрузка...</p>
        </div>
      </div>
    );
  }

  if (!session?.isAdmin) {
    return null;
  }

  const exportToCSV = () => {
    if (!leads || leads.length === 0) return;

    const headers = ["Email", "Компания", "Тип бизнеса", "Дата регистрации"];
    const rows = leads.map(lead => [
      lead.email,
      lead.company,
      businessTypeLabels[lead.businessType] || lead.businessType,
      format(new Date(lead.createdAt), "dd.MM.yyyy HH:mm", { locale: ru })
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `leads_${format(new Date(), "yyyy-MM-dd")}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="py-12">
        <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Панель администратора</h1>
              <p className="text-muted-foreground">
                Список зарегистрированных потенциальных клиентов
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={handleLogout}
                data-testid="button-logout"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Выйти
              </Button>
              <Button
                onClick={exportToCSV}
                disabled={!leads || leads.length === 0}
                data-testid="button-export-csv"
              >
                <Download className="mr-2 h-4 w-4" />
                Экспорт в CSV
              </Button>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3 mb-8">
            <Card className="p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Всего лидов</p>
                  <p className="text-2xl font-bold" data-testid="text-total-leads">
                    {leads?.length || 0}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <Mail className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Продукты питания</p>
                  <p className="text-2xl font-bold">
                    {leads?.filter(l => l.businessType === "food").length || 0}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <Building2 className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Стройматериалы</p>
                  <p className="text-2xl font-bold">
                    {leads?.filter(l => l.businessType === "construction").length || 0}
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {isLoading ? (
            <Card className="p-12">
              <div className="text-center text-muted-foreground">
                Загрузка данных...
              </div>
            </Card>
          ) : !leads || leads.length === 0 ? (
            <Card className="p-12">
              <div className="text-center text-muted-foreground">
                Пока нет зарегистрированных лидов
              </div>
            </Card>
          ) : (
            <Card>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="px-6 py-4 text-left text-sm font-semibold">Email</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Компания</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Тип бизнеса</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Дата регистрации</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead, index) => (
                      <tr
                        key={lead.id}
                        className="border-b last:border-0 hover-elevate"
                        data-testid={`row-lead-${index}`}
                      >
                        <td className="px-6 py-4 text-sm">{lead.email}</td>
                        <td className="px-6 py-4 text-sm">{lead.company}</td>
                        <td className="px-6 py-4 text-sm">
                          <Badge variant="secondary">
                            {businessTypeLabels[lead.businessType] || lead.businessType}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">
                          {format(new Date(lead.createdAt), "dd.MM.yyyy HH:mm", { locale: ru })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
