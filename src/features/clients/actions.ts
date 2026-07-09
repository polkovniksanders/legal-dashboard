"use server";

import { revalidatePath } from "next/cache";

import { clientFormSchema, type ClientFormValues } from "@/entities/client";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type ClientActionResult =
  | { success: true }
  | { success: false; error: string };

const GENERIC_ERROR = "Не удалось сохранить изменения. Попробуйте ещё раз.";

export async function createClientAction(
  values: ClientFormValues,
): Promise<ClientActionResult> {
  const parsed = clientFormSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, error: "Проверьте правильность заполнения формы" };
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.from("clients").insert({
    name: parsed.data.name,
    phone: parsed.data.phone,
    status: parsed.data.status,
  });

  if (error) {
    console.error("createClientAction:", error.message);
    return { success: false, error: GENERIC_ERROR };
  }

  revalidatePath("/dashboard");
  return { success: true };
}

export async function updateClientAction(
  id: string,
  values: ClientFormValues,
): Promise<ClientActionResult> {
  const parsed = clientFormSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, error: "Проверьте правильность заполнения формы" };
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase
    .from("clients")
    .update({
      name: parsed.data.name,
      phone: parsed.data.phone,
      status: parsed.data.status,
    })
    .eq("id", id);

  if (error) {
    console.error("updateClientAction:", error.message);
    return { success: false, error: GENERIC_ERROR };
  }

  revalidatePath("/dashboard");
  return { success: true };
}

export async function deleteClientAction(
  id: string,
): Promise<ClientActionResult> {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.from("clients").delete().eq("id", id);

  if (error) {
    console.error("deleteClientAction:", error.message);
    return { success: false, error: "Не удалось удалить клиента" };
  }

  revalidatePath("/dashboard");
  return { success: true };
}