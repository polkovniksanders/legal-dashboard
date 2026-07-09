"use server";

import { redirect } from "next/navigation";

import { createSupabaseServerClient } from "@/lib/supabase/server";

import { loginSchema, type LoginValues } from "./model/schema";

export interface AuthActionResult {
  error: string;
}

export async function signIn(
  values: LoginValues,
): Promise<AuthActionResult | never> {
  const parsed = loginSchema.safeParse(values);
  if (!parsed.success) {
    return { error: "Проверьте правильность введённых данных" };
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);

  if (error) {
    return { error: "Неверный email или пароль" };
  }

  redirect("/dashboard");
}

export async function signOut(): Promise<never> {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/login");
}
