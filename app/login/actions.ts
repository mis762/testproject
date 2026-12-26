"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { hasSupabaseEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export async function login(formData: FormData) {
  if (!hasSupabaseEnv()) {
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    if (email === "admin@talwarsons.in" && password === "Admin@12345") {
      redirect("/dashboard");
    }

    redirect("/login?error=demo-login");
  }

  const supabase = await createClient();
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    redirect("/login?error=login");
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function signup(formData: FormData) {
  if (!hasSupabaseEnv()) {
    redirect("/login?error=supabase-not-configured");
  }

  const supabase = await createClient();
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  const { error } = await supabase.auth.signUp({ email, password });

  if (error) {
    redirect("/login?error=signup");
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function magicLink(formData: FormData) {
  if (!hasSupabaseEnv()) {
    redirect("/login?error=supabase-not-configured");
  }

  const supabase = await createClient();
  const email = String(formData.get("email") ?? "");

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: "/dashboard"
    }
  });

  if (error) {
    redirect("/login?error=magic-link");
  }

  redirect("/login?sent=magic-link");
}
