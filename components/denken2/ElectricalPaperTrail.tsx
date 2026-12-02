import { BreadcrumbJsonLd } from "@/components/seo/Breadcrumbs";

export function ElectricalPaperTrail({ exam, examPath, paper, paperPath, number }: {
  exam: string; examPath: string; paper: string; paperPath: string; number?: number;
}) {
  const items = [{ name: exam, href: examPath }, { name: paper, href: paperPath }];
  if (number !== undefined) items.push({ name: `問${number}`, href: `${paperPath}/q${number}` });
  return <BreadcrumbJsonLd items={items} />;
}
