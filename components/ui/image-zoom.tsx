"use client";

import { useRef, useState, type ReactNode } from "react";
import { CachedImage } from "@/mobile/shared/CachedImage";
import { cn } from "@/lib/utils";

export function ImageZoom({ src, alt, width, height, children, className, triggerLabel, onOpen }: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  children: ReactNode;
  className?: string;
  triggerLabel?: string;
  onOpen?: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);
  return <>
    <button type="button" aria-label={triggerLabel ? `${triggerLabel}（${alt}）` : `${alt}を拡大`} aria-haspopup="dialog"
      className={cn("block cursor-zoom-in rounded focus-visible:outline-2 focus-visible:outline-primary", className)}
      onClick={() => {
        dialog.current?.showModal();
        setOpened(true);
        onOpen?.();
      }}>
      {children}
    </button>
    <dialog ref={dialog} role="dialog" aria-label={`${alt}の拡大図`}
      className="m-auto max-h-[90dvh] max-w-[95vw] overflow-hidden rounded-xl bg-white p-0 text-slate-900 backdrop:bg-black/60"
      onKeyDown={event => event.stopPropagation()}>
      <div className="p-2">
        <button type="button" className="min-h-11 rounded border px-4" onClick={() => dialog.current?.close()}>拡大図を閉じる</button>
      </div>
      <div tabIndex={0} role="region" aria-label="図表のスクロール領域"
        className="max-h-[calc(90dvh-3.75rem)] max-w-full overflow-auto overscroll-contain">
        {opened && <CachedImage src={src} alt={alt} width={width} height={height}
          className="block h-auto min-w-[min(36rem,150vw)] max-w-none" />}
      </div>
    </dialog>
  </>;
}
