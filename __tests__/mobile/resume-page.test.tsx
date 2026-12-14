import { expect, it, vi } from "vitest";
import ExamPage from "@/app/e-learning/exams/[id]/page";
import { ContentPage } from "@/mobile/server/ContentPage";

vi.mock("@/lib/billing/content-policy", () => ({ strictContentGateEnabled: () => true }));

const id = "lckohyo-LC20260401-2";
const path = `/e-learning/exams/${id}`;

it("forwards the resume query before returning the strict content page", async () => {
  const result = await ExamPage({
    params: Promise.resolve({ id }),
    searchParams: Promise.resolve({ question: `${id}-q2`, view: "summary" }),
  });
  expect(result.type).toBe(ContentPage);
  expect(result.props).toMatchObject({ path, initialId: `${id}-q2`, initialView: "summary" });
});

it("does not accept array-valued resume IDs", async () => {
  const result = await ExamPage({
    params: Promise.resolve({ id }),
    searchParams: Promise.resolve({ question: ["x", "y"] }),
  });
  expect(result.type).toBe(ContentPage);
  expect(result.props).toMatchObject({ path, initialId: undefined, initialView: "question" });
});
