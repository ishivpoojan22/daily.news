"use client";

import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

export function ArticleModal({ children }: { children: ReactNode }) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="article-modal-title"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          router.back();
        }
      }}
      onCancel={(event) => {
        event.preventDefault();
        router.back();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) router.back();
      }}
      className="fixed inset-0 m-auto max-h-11/12 w-11/12 max-w-5xl overflow-y-auto rounded-xl border border-border bg-background text-foreground shadow-xl backdrop:bg-black/70"
    >
      <div className="sticky top-0 z-10 flex justify-end border-b border-border bg-surface p-2">
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="Close article"
          className="rounded-lg p-2 text-muted hover:bg-background hover:text-foreground"
        >
          <X className="size-5" />
        </button>
      </div>
      {children}
    </dialog>
  );
}
