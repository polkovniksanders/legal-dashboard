import type { Metadata } from "next";

import { computeClientStats } from "@/entities/client";
import { getClients } from "@/entities/client/api/get-clients";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { ClientsTable } from "@/widgets/clients-table/clients-table";
import { Header } from "@/widgets/header/header";
import { StatsCards } from "@/widgets/stats-cards/stats-cards";

export const metadata: Metadata = {
  title: "Dashboard — CRM для юриста",
};

export default async function DashboardPage() {
  const supabase = await createSupabaseServerClient();
  const [
    {
      data: { user },
    },
    clients,
  ] = await Promise.all([supabase.auth.getUser(), getClients()]);

  const stats = computeClientStats(clients);

  return (
    <div className="min-h-svh bg-muted/40">
      <Header userEmail={user?.email ?? null} />
      <main className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
        <StatsCards stats={stats} />
        <ClientsTable clients={clients} />
      </main>
    </div>
  );
}