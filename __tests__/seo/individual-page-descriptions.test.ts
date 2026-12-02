import { expect, it } from "vitest";
import * as cases from "@/app/chusho-secondary/[year]/[case]/page";
import * as fp2 from "@/app/fp2/practical/[edition]/[number]/page";
import * as fp3 from "@/app/fp3/practical/[edition]/[number]/page";
import * as sentaku from "@/app/sharoushi/sentaku/[edition]/[number]/page";
import { metadata as weatherExam } from "@/app/kisho/page";
import { metadata as studyPlan } from "@/app/study-plan/page";

it("distinguishes every case and practical question even when editions reuse a question stem", async () => {
  const pages = [
    weatherExam, studyPlan,
    ...await Promise.all(cases.generateStaticParams().map(params => cases.generateMetadata({ params: Promise.resolve(params) }))),
  ];
  for (const route of [fp2, fp3, sentaku]) {
    const entries = await Promise.all(route.generateStaticParams().map(params =>
      route.generateMetadata({ params: Promise.resolve(params) }),
    ));
    pages.push(...entries);
  }
  for (const page of pages) expect(page.description?.trim(), String(page.alternates?.canonical)).toBeTruthy();
  expect(new Set(pages.map(page => page.description)).size).toBe(pages.length);
});
