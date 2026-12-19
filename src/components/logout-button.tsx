"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <button
      onClick={handleLogout}
      className="border border-line px-4 py-2 text-sm uppercase tracking-widest text-muted transition-colors hover:border-foreground hover:text-foreground"
    >
      Keluar
    </button>
  );
}
