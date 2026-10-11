"use client";
import { AuthProvider } from "@/providers/AuthProvider";
import { HeroUIProvider } from "@heroui/system";
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { Toaster } from "sonner";

const queryClient = new QueryClient();

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <HeroUIProvider>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <Toaster position="top-right" richColors />
          {children}
        </AuthProvider>
      </QueryClientProvider>
    </HeroUIProvider>
  );
}