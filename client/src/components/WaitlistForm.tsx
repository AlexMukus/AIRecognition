import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { insertLeadSchema } from "@shared/schema";
import type { z } from "zod";
import { Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { useLanguage } from "@/lib/i18n";

type FormValues = z.infer<typeof insertLeadSchema>;

export function WaitlistForm() {
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();
  const { t } = useLanguage();

  const form = useForm<FormValues>({
    resolver: zodResolver(insertLeadSchema),
    defaultValues: {
      email: "",
      company: "",
      businessType: "",
    },
  });

  const createLeadMutation = useMutation({
    mutationFn: async (data: FormValues) => {
      return await apiRequest("POST", "/api/leads", data);
    },
    onSuccess: () => {
      setIsSuccess(true);
      toast({
        title: t("form.toast.success.title"),
        description: t("form.toast.success.desc"),
      });
      form.reset();
      setTimeout(() => setIsSuccess(false), 3000);
    },
    onError: (error: Error) => {
      toast({
        title: t("form.toast.error.title"),
        description: error.message || t("form.toast.error.desc"),
        variant: "destructive",
      });
    },
  });

  const onSubmit = async (data: FormValues) => {
    createLeadMutation.mutate(data);
  };

  return (
    <section id="waitlist-form" className="py-16 md:py-20 lg:py-24">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <div className="text-center space-y-4 mb-8">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              {t("form.title")}
            </h2>
            <p className="text-lg text-muted-foreground">
              {t("form.subtitle")}
            </p>
          </div>

          <Card className="p-8">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("form.email")}</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder={t("form.email.placeholder")}
                          {...field} 
                          data-testid="input-email"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="company"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("form.company")}</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder={t("form.company.placeholder")}
                          {...field} 
                          data-testid="input-company"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="businessType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("form.businessType")}</FormLabel>
                      <Select 
                        onValueChange={field.onChange} 
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger data-testid="select-business-type">
                            <SelectValue placeholder={t("form.businessType.placeholder")} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="food" data-testid="option-food">
                            {t("form.businessType.food")}
                          </SelectItem>
                          <SelectItem value="construction" data-testid="option-construction">
                            {t("form.businessType.construction")}
                          </SelectItem>
                          <SelectItem value="other" data-testid="option-other">
                            {t("form.businessType.other")}
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full" 
                  size="lg"
                  disabled={createLeadMutation.isPending || isSuccess}
                  data-testid="button-submit-form"
                >
                  {createLeadMutation.isPending && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                  {isSuccess && <CheckCircle2 className="mr-2 h-5 w-5" />}
                  {isSuccess ? t("form.success") : t("form.submit")}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  {t("form.privacy")}
                </p>
              </form>
            </Form>
          </Card>
        </div>
      </div>
    </section>
  );
}
