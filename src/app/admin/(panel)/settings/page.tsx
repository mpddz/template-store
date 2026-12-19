import { LogoUploader } from "@/components/admin/logo-uploader";
import { SettingsForm } from "@/components/admin/settings-form";
import { createClient } from "@/lib/supabase/server";

export default async function AdminSettingsPage() {
  const supabase = await createClient();
  const { data: settings } = await supabase
    .from("settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  return (
    <div>
      <h1 className="font-serif text-4xl">Pengaturan Toko</h1>
      <p className="mt-1 text-sm text-muted">
        Informasi ini tampil di header, halaman checkout, dan About Us.
      </p>

      <div className="mt-6 max-w-xl">
        <LogoUploader logoUrl={settings?.logo_url ?? null} />
      </div>

      <SettingsForm settings={settings} />
    </div>
  );
}
