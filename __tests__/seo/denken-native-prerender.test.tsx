import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import Denken1Question, { generateMetadata as denken1Metadata, generateStaticParams as denken1Prerenders } from "@/app/denken1/[edition]/[subject]/[number]/page";
import Denken1Subject, { generateStaticParams as denken1Subjects } from "@/app/denken1/[edition]/[subject]/page";
import Denken2Question, { generateMetadata as denken2Metadata, generateStaticParams as denken2Prerenders } from "@/app/denken2/[edition]/[subject]/[number]/page";
import Denken2Subject, { generateStaticParams as denken2Subjects } from "@/app/denken2/[edition]/[subject]/page";
import Denken3Question, { generateMetadata as denken3Metadata, generateStaticParams as denken3Prerenders } from "@/app/denken3/[edition]/[subject]/[number]/page";
import Denken3Subject, { generateStaticParams as denken3Subjects } from "@/app/denken3/[edition]/[subject]/page";
import law2021 from "@/data/questions/denken2/native-2021-law.json";
import { strictContentGateEnabled } from "@/lib/billing/content-policy";
import { denken1NativeQuestionPaths } from "@/lib/denken1/native";
import { nativeQuestionPaths } from "@/lib/denken2/native";
import { denken3NativeQuestionPaths, denken3NativeSittingLabel } from "@/lib/denken3/native";

vi.mock("@/mobile/server/ContentPage", () => ({ ContentPage: () => null }));
vi.mock("@/lib/billing/content-policy", () => ({ strictContentGateEnabled: vi.fn(() => false) }));

const exams = [
  { label: "電験一種", paths: denken1NativeQuestionPaths, prerenders: denken1Prerenders, metadata: denken1Metadata, subjects: denken1Subjects, question: Denken1Question, subject: Denken1Subject },
  { label: "電験二種", paths: nativeQuestionPaths, prerenders: denken2Prerenders, metadata: denken2Metadata, subjects: denken2Subjects, question: Denken2Question, subject: Denken2Subject },
  { label: "電験三種", paths: denken3NativeQuestionPaths, prerenders: denken3Prerenders, metadata: denken3Metadata, subjects: denken3Subjects, question: Denken3Question, subject: Denken3Subject },
];

describe("published electrical original exam routes", () => {
  for (const exam of exams) {
    const paths = exam.paths();
    const subjects = exam.subjects();
    it(`renders all ${paths.length} ${exam.label} originals on demand and ${subjects.length} subject indexes`, async () => {
      expect(paths.length).toBeGreaterThan(0);
      expect(exam.prerenders()).toEqual([]);
      for (const path of paths) {
        const [, , edition, subject, number] = path.split("/");
        const props = { params: Promise.resolve({ edition, subject, number }) };
        expect((await exam.metadata(props)).alternates?.canonical).toBe(path);
        expect(renderToStaticMarkup(await exam.question(props)), path).toContain("公式正答PDF");
      }
      for (const params of subjects) {
        const html = renderToStaticMarkup(await exam.subject({ params: Promise.resolve(params) }));
        expect(html, JSON.stringify(params)).toContain(denken3NativeSittingLabel(params.edition));
      }
    });

    it(`keeps unpublished ${exam.label} question URLs at 404 with the content gate enabled`, async () => {
      const [, , edition, subject, number] = paths[0].split("/");
      vi.mocked(strictContentGateEnabled).mockReturnValue(true);
      try {
        await expect(exam.question({ params: Promise.resolve({ edition, subject, number }) })).resolves.toBeTruthy();
        await expect(exam.question({ params: Promise.resolve({ edition, subject, number: "q0" }) }))
          .rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
      } finally {
        vi.mocked(strictContentGateEnabled).mockReturnValue(false);
      }
    });
  }

  it("links the original 2021 Denken2 answer PDF and the question from its subject index", async () => {
    const subject = { edition: "2021-primary", subject: "law" };
    const question = { ...subject, number: "q1" };
    const original = await Denken2Question({ params: Promise.resolve(question) });
    expect(renderToStaticMarkup(original)).toContain(law2021.sourceAnswerUrl);
    const index = await Denken2Subject({ params: Promise.resolve(subject) });
    expect(renderToStaticMarkup(index)).toContain('href="/denken2/2021-primary/law/q1"');
  });
});
