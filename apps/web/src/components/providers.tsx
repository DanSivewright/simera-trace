"use client";

import { Toaster } from "@simera-trace/ui/components/toast";
import { QueryClientProvider } from "@tanstack/react-query";

import { queryClient } from "@/utils/orpc";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster theme="light" />
    </QueryClientProvider>
  );
}
