import { notFound } from "next/navigation";
import { questionSitemapChunks } from "@/lib/seo/question-sitemap-chunks";
import { renderQuestionsSitemapChunkXml } from "@/lib/seo/sitemap-xml";

export const dynamic = "force-static";

export const dynamicParams = false;

export async function generateStaticParams() {
  return questionSitemapChunks().map(({ id }) => ({ id }));
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!questionSitemapChunks().some(chunk => chunk.id === id)) notFound();
  return new Response(renderQuestionsSitemapChunkXml(id), {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
