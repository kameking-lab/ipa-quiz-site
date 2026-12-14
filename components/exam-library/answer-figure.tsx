import Image from "next/image";
import type { AnswerFigure } from "@/lib/learning-assets";
import { ImageZoom } from "@/components/ui/image-zoom";

/** Enlargement stays in the app and uses the same durable image as the thumbnail. */
export function AnswerFigureView({ figure }: { figure: AnswerFigure }) {
  return <figure>
    <ImageZoom src={figure.src} alt={figure.alt} width={figure.width} height={figure.height}>
      <Image src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} className="h-auto max-w-full rounded-lg bg-white" />
    </ImageZoom>
    <figcaption className="mt-1 text-xs">{figure.alt}：{figure.official ? "公式の正答例から抜粋" : "模範解答用の模式図（独自作成）"}。図を押すと拡大できます。</figcaption>
  </figure>;
}
