"use client";

import Image from "next/image";
import { useCallback, useTransition } from "react";
import { useDropzone } from "react-dropzone";
import { deleteLogo, uploadLogo } from "@/app/admin/actions";

export function LogoUploader({ logoUrl }: { logoUrl: string | null }) {
  const [pending, startTransition] = useTransition();

  const onDrop = useCallback((files: File[]) => {
    const file = files[0];
    if (!file) return;
    startTransition(async () => {
      const formData = new FormData();
      formData.set("file", file);
      await uploadLogo(formData);
    });
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    maxFiles: 1,
    disabled: pending,
  });

  return (
    <div>
      <p className="mb-2 block text-xs uppercase tracking-widest text-muted">
        Logo Toko (menggantikan nama di header)
      </p>

      {logoUrl && (
        <div className="mb-3 flex items-center gap-4">
          <Image
            src={logoUrl}
            alt="Logo"
            width={140}
            height={36}
            className="h-9 w-auto object-contain"
          />
          <button
            onClick={() =>
              startTransition(async () => {
                await deleteLogo();
              })
            }
            className="text-xs uppercase tracking-widest text-muted hover:text-accent"
          >
            Hapus logo
          </button>
        </div>
      )}

      <div
        {...getRootProps()}
        className={`cursor-pointer border border-dashed px-6 py-8 text-center text-sm transition-colors ${
          isDragActive
            ? "border-foreground bg-line/30 text-foreground"
            : "border-line text-muted hover:border-foreground hover:text-foreground"
        } ${pending ? "pointer-events-none opacity-50" : ""}`}
      >
        <input {...getInputProps()} />
        {pending
          ? "Mengupload..."
          : isDragActive
            ? "Lepaskan logo di sini"
            : "Drag & drop logo, atau klik untuk pilih"}
      </div>
    </div>
  );
}
