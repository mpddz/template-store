"use client";

import { useCallback, useState, useTransition } from "react";
import { useDropzone } from "react-dropzone";
import { uploadProductImage } from "@/app/admin/actions";

export function ImageUploader({ productId }: { productId: string }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(
    (files: File[]) => {
      setError(null);
      startTransition(async () => {
        for (const file of files) {
          const formData = new FormData();
          formData.set("product_id", productId);
          formData.set("file", file);
          await uploadProductImage(formData);
        }
      });
    },
    [productId],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    disabled: pending,
  });

  return (
    <div>
      <div
        {...getRootProps()}
        className={`cursor-pointer border border-dashed px-6 py-10 text-center text-sm transition-colors ${
          isDragActive
            ? "border-foreground bg-line/30 text-foreground"
            : "border-line text-muted hover:border-foreground hover:text-foreground"
        } ${pending ? "pointer-events-none opacity-50" : ""}`}
      >
        <input {...getInputProps()} />
        {pending
          ? "Mengupload..."
          : isDragActive
            ? "Lepaskan foto di sini"
            : "Drag & drop foto, atau klik untuk pilih"}
      </div>
      {error && <p className="mt-2 text-sm text-accent">{error}</p>}
    </div>
  );
}
