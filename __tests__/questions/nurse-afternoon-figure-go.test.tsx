import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { withArchivedNurseContent } from "../fixtures/kangoshi-before-completion";
import { historicalNurseHash } from "./nurse-pm-category-hash";
import { QuestionFigures } from "@/components/quiz/QuestionFigures";
import { KANGOSHI_QUESTIONS as ALL_KANGOSHI_QUESTIONS } from "@/data/questions/kangoshi";
// This frozen source-intake regression covers 2024/2025; medical-history.test.tsx covers older years.
const KANGOSHI_QUESTIONS = ALL_KANGOSHI_QUESTIONS.filter(question => question.year >= 2024);
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import proof from "@/docs/evidence/nurse-afternoon-figure-go-20261010/INTEGRATION.json";

const sha = (value: string | Buffer) => createHash("sha256").update(value).digest("hex");
const byId = new Map(KANGOSHI_QUESTIONS.map(question => [question.id, question]));

describe("nursing PM original figures added after 416 originals", () => {
  it("retains all 416 previous question objects and the two documented original figures", () => {
    expect(proof.previous416ObjectHashes).toHaveLength(416);
    for (const old of proof.previous416ObjectHashes) expect(historicalNurseHash(byId.get(old.id), old.id), old.id).toBe(old.sha256);
    expect(KANGOSHI_QUESTIONS).toHaveLength(479);
    expect(new Set(KANGOSHI_QUESTIONS.map(question => question.id)).size).toBe(479);
    expect(proof.figures.map(figure => figure.id).sort()).toEqual([
      "kangoshi-2024-annual-pm-q19", "kangoshi-2025-annual-pm-q58",
    ]);
    expect(byId.has("kangoshi-2025-annual-am-q32")).toBe(false);
  });

  it("preserves the official PM 77 key and presents the difference with the original figure", () => {
    const question = byId.get("kangoshi-2025-annual-pm-q77")!;
    expect(question.sourcePdfUrl).toBe("https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp260424-05c_01.pdf#page=30");
    expect(question.sourceAnswerUrl).toBe("https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp260424-05seitou.pdf#page=1");
    expect(question.officialAnswerNumber).toBe("4");
    expect(question.answer).toBe("エ");
    expect(question.choices?.エ).toBe("④");
    expect(question.explanation).toContain("公式正答は4（④）ですが、原図では第一減数分裂は③に当たります。");
    expect(question.imageUrls).toEqual(["/images/exams/kangoshi/plan5-114/115-pm-q77.webp"]);
    expect(readFileSync("public/images/exams/kangoshi/plan5-114/115-pm-q77.webp").subarray(8, 12).toString("ascii")).toBe("WEBP");
  });

  it("uses each official source stem, all four choices, official key and exact original figure bytes", () => {
    for (const figure of proof.figures) {
      const question = byId.get(figure.id)!;
      expect(historicalNurseHash(question, figure.id), figure.id).toBe(figure.objectSha256);
      expect(question.year).toBe(figure.year);
      expect(question.session).toBe("pm");
      expect(question.qNumber).toBe(figure.qNumber);
      expect(withArchivedNurseContent(question).question).toBe(figure.sourceStem);
      if (figure.id === "kangoshi-2025-annual-pm-q58") {
        expect(question.question).toContain("\nhypertension\n高血圧症");
      }
      expect(Object.values(question.choices ?? {})).toEqual(figure.sourceChoices);
      expect(question.officialAnswerNumber).toBe(figure.officialKey[0]);
      expect(question.answer).toBe(Object.keys(question.choices ?? {})[Number(figure.officialKey[0]) - 1]);
      expect(Object.keys(question.choiceExplanations ?? {}).sort()).toEqual(Object.keys(question.choices ?? {}).sort());
      expect(question.imageUrls).toEqual(["/" + figure.assetPath.replace(/^public\//, "")]);
      expect(question.imageAltTexts).toEqual([figure.altText]);
      expect(question.sourcePdfUrl).toContain(`#page=${figure.sourcePdfPhysicalPage}`);
      expect(isPracticeReadyQuestion(question)).toBe(true);

      const asset = readFileSync(figure.assetPath);
      expect(sha(asset)).toBe(figure.assetSha256);
      expect(asset.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
      expect(asset.readUInt32BE(16)).toBeGreaterThan(390);
      const html = renderToStaticMarkup(<QuestionFigures question={question} />);
      const img = new DOMParser().parseFromString(html, "text/html").querySelector("img");
      expect(img?.getAttribute("src")).toBe(question.imageUrls?.[0]);
      expect(img?.getAttribute("alt")).toBe(figure.altText);
    }
  });
});
