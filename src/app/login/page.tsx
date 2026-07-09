import type { Metadata } from "next";

import { LoginForm } from "@/features/auth/ui/login-form";

export const metadata: Metadata = {
  title: "Вход — CRM для юриста",
};

export default function LoginPage() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-muted/40 p-4">
      <LoginForm />
    </main>
  );
}