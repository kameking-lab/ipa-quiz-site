import { notFound } from "next/navigation";
import { prioritySitemaps } from "@/lib/seo/sitemap-xml";

export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  return Array.from(prioritySitemaps().keys(), id => ({ id }));
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const xml = prioritySitemaps().get(id);
  if (xml === undefined) notFound();
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
