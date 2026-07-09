import { LogOut, Scale } from "lucide-react";

import { signOut } from "@/features/auth/actions";
import { Button } from "@/components/ui/button";

export function Header({ userEmail }: { userEmail: string | null }) {
  return (
    <header className="border-b bg-card">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-2">
          <Scale className="size-5 text-primary" />
          <span className="text-lg font-semibold">CRM для юриста</span>
        </div>
        <div className="flex items-center gap-3">
          {userEmail && (
            <span className="hidden text-sm text-muted-foreground sm:inline">
              {userEmail}
            </span>
          )}
          <form action={signOut}>
            <Button variant="outline" size="sm" type="submit">
              <LogOut className="size-4" />
              Выйти
            </Button>
          </form>
        </div>
      </div>
    </header>
  );
}