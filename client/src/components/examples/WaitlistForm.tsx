import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { WaitlistForm } from "../WaitlistForm";

export default function WaitlistFormExample() {
  return (
    <QueryClientProvider client={queryClient}>
      <WaitlistForm />
      <Toaster />
    </QueryClientProvider>
  );
}
