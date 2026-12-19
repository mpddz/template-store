"use client";

import { useActionState } from "react";
import { updateSettings } from "@/app/admin/actions";

type Settings = {
  store_name: string;
  whatsapp: string | null;
  bank_account: string | null;
  instagram_url?: string | null;
  tiktok_url?: string | null;
  facebook_url?: string | null;
  youtube_url?: string | null;
} | null;

export function SettingsForm({ settings }: { settings: Settings }) {
  const [state, formAction, pending] = useActionState(updateSettings, null);

  return (
    <form action={formAction} className="mt-6 max-w-xl space-y-4">
      <label className="block">
        <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
          Nama Toko
        </span>
        <input
          name="store_name"
          required
          defaultValue={settings?.store_name ?? ""}
          className="w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-foreground"
        />
      </label>

      <label className="block">
        <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
          Nomor WhatsApp (contoh: 6281234567890)
        </span>
        <input
          name="whatsapp"
          inputMode="tel"
          defaultValue={settings?.whatsapp ?? ""}
          className="w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-foreground"
        />
      </label>

      <label className="block">
        <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
          Rekening Bank (contoh: BCA 1234567890 a.n. Nama)
        </span>
        <input
          name="bank_account"
          defaultValue={settings?.bank_account ?? ""}
          className="w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-foreground"
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
            Instagram URL
          </span>
          <input
            name="instagram_url"
            placeholder="https://instagram.com/..."
            defaultValue={settings?.instagram_url ?? ""}
            className="w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-foreground"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
            TikTok URL
          </span>
          <input
            name="tiktok_url"
            placeholder="https://tiktok.com/@..."
            defaultValue={settings?.tiktok_url ?? ""}
            className="w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-foreground"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
            Facebook URL
          </span>
          <input
            name="facebook_url"
            placeholder="https://facebook.com/..."
            defaultValue={settings?.facebook_url ?? ""}
            className="w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-foreground"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
            YouTube URL
          </span>
          <input
            name="youtube_url"
            placeholder="https://youtube.com/@..."
            defaultValue={settings?.youtube_url ?? ""}
            className="w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-foreground"
          />
        </label>
      </div>

      {state?.error && <p className="text-sm text-accent">{state.error}</p>}
      {state?.ok && <p className="text-sm text-green-600">Tersimpan.</p>}

      <button
        type="submit"
        disabled={pending}
        className="bg-foreground px-6 py-3 text-sm uppercase tracking-widest text-background transition-opacity hover:opacity-80 disabled:opacity-40"
      >
        {pending ? "Menyimpan..." : "Simpan Pengaturan"}
      </button>
    </form>
  );
}
