import Image from "next/image";
import { idleArt, qualificationStudyArt, type IdleVariant } from "@/lib/home/study-room";
import { cn } from "@/lib/utils";

// Override the unlayered .p3-hero dimensions only on small question screens.
export const questionHeroClassName =
  "p3-landscape p3-hero max-sm:min-h-0! max-sm:grid-cols-[minmax(0,1fr)_4rem]! max-sm:py-2!";

export function P3Mascot({ exam, pose, className }: { exam: string; pose?: IdleVariant; className?: string }) {
  const src = (pose && idleArt(exam, pose)) || qualificationStudyArt(exam);
  return <Image src={src} alt="" width={134} height={134} unoptimized className={cn("p3-mascot", className)} />;
}
