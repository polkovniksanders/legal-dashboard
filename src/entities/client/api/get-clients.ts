import "server-only";

import { createSupabaseServerClient } from "@/lib/supabase/server";

import { mapClientRow, type Client, type ClientRow } from "../model/types";

export async function getClients(): Promise<Client[]> {
  const supabase = await createSupabaseServerClient();

  const { data, error } = await supabase
    .from("clients")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Не удалось загрузить клиентов: ${error.message}`);
  }

  return (data as ClientRow[]).map(mapClientRow);
}