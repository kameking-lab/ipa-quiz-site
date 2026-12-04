import Image from "next/image";
import appFace from "@/public/brand/app-face-192.png";
import { cn } from "@/lib/utils";

interface Props {
  className?: string;
  iconOnly?: boolean;
}

export function SiteLogo({ className, iconOnly = false }: Props) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <Image src={appFace} alt="" width={36} height={36} className="rounded-full" />
      {!iconOnly && (
        <span className="text-base font-bold tracking-tight text-foreground">
          過去問AI
        </span>
      )}
    </span>
  );
}
