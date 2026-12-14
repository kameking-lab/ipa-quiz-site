"use client";

import { useMemo } from "react";
import QRCode from "@/lib/billing/vendor/qr";

export function PaywallQr({ href }: { href: string }) {
  const { size, path } = useMemo(() => {
    const qr = new QRCode(-1, 1); // Automatic version, low error correction.
    qr.addData(href);
    qr.make();
    const size = qr.getModuleCount();
    const modules: string[] = [];
    for (let row = 0; row < size; row++) {
      for (let column = 0; column < size; column++) {
        if (qr.isDark(row, column)) modules.push(`M${column} ${row}h1v1h-1z`);
      }
    }
    return { size, path: modules.join("") };
  }, [href]);

  return <svg role="img" aria-label="練習ページを開くQRコード" viewBox={`-4 -4 ${size + 8} ${size + 8}`}
    width={(size + 8) * 4} height={(size + 8) * 4} className="h-auto max-w-full bg-white" shapeRendering="crispEdges">
    <rect x={-4} y={-4} width={size + 8} height={size + 8} fill="#fff" />
    <path fill="#000" d={path} />
  </svg>;
}
