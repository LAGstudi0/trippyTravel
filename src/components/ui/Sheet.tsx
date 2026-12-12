"use client";

import clsx from "clsx";
import { X } from "lucide-react";
import { useRef, type ReactNode } from "react";

/** Icon button that opens its children in a native modal dialog. */
export function Sheet({ label, icon, className, children }: { label: string; icon: ReactNode; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();

  return (
    <>
      <button type="button" aria-label={label} onClick={() => ref.current?.showModal()} className={clsx("grid size-12 place-items-center rounded-full text-ink", className)}>
        {icon}
      </button>
      <dialog
        ref={ref}
        aria-label={label}
        onClick={(e) => {
          if (e.target === e.currentTarget || (e.target as HTMLElement).closest("a")) close();
        }}
        onSubmit={close}
        className="m-0 h-dvh max-h-none w-[min(360px,100%)] bg-white text-ink backdrop:bg-black/40"
      >
        <div className="p-6">
          <button type="button" aria-label="Close" onClick={close} className="mb-4 ml-auto grid size-10 place-items-center rounded-full bg-surface">
            <X className="size-5" />
          </button>
          {children}
        </div>
      </dialog>
    </>
  );
}
