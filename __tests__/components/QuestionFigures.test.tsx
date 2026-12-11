import { mkdtemp, mkdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fireEvent, render, screen, within } from "@testing-library/react";
import sharp from "sharp";
import { expect, it, vi } from "vitest";
import { DENKO2_2026_PILOT } from "@/data/questions/denko2";
import { ChoiceButton } from "@/components/quiz/ChoiceButton";
import { QuestionFigures } from "@/components/quiz/QuestionFigures";
import { createQuestionFigureIndex } from "@/scripts/question-figure-dimensions";

it("renders a question diagram with the source dimensions before the lazy image can load", async () => {
  const root = await mkdtemp(join(tmpdir(), "question-figures-"));
  try {
    const src = DENKO2_2026_PILOT[0].imageUrls![0];
    const asset = join(root, "public", src);
    await mkdir(join(asset, ".."), { recursive: true });
    await sharp({ create: { width: 640, height: 320, channels: 3, background: "#ffffff" } }).png().toFile(asset);
    const question = await createQuestionFigureIndex(root)(DENKO2_2026_PILOT[0]);
    render(<QuestionFigures question={question} />);
    const image = screen.getByRole("img");
    expect(image).toHaveAttribute("src", src);
    expect(image).toHaveAttribute("loading", "lazy");
    expect(image).toHaveAttribute("width", "640");
    expect(image).toHaveAttribute("height", "320");
    const original = screen.getByRole("link", { name: /原寸画像を開く/ });
    expect(original).toHaveAttribute("href", src);
    expect(original).toHaveAttribute("target", "_blank");
    expect(original).toHaveAttribute("rel", "noopener noreferrer");
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

it("opens the Denko2 choice diagram without selecting the answer", () => {
  const question = DENKO2_2026_PILOT.find(item => item.qNumber === 10)!;
  const answer = vi.fn();
  const src = question.choiceImageUrls!.ア;
  const { container } = render(<ChoiceButton choiceKey="ア" text={question.choices!.ア!} imageUrl={src}
    imageDimensions={{ width: 320, height: 160 }}
    imageExam="denko2" revealed={false} correct={false} selected={false} disabled={false} onClick={answer} />);
  const dialog = container.querySelector("dialog")!;
  Object.defineProperty(dialog, "showModal", { value: () => { dialog.open = true; } });
  Object.defineProperty(dialog, "close", { value: () => { dialog.open = false; } });
  const choice = screen.getByRole("radio");
  const thumbnail = within(choice).getByRole("img");
  expect(thumbnail).toHaveAttribute("src", src);
  expect(thumbnail).toHaveAttribute("width", "320");
  expect(thumbnail).toHaveAttribute("height", "160");
  const zoom = screen.getByRole("button", { name: "選択肢アの図を拡大" });
  const original = screen.getByRole("link", { name: /原寸画像を開く/ });
  expect(original).toHaveAttribute("href", src);
  expect(choice).not.toContainElement(zoom);
  expect(choice).not.toContainElement(original);
  fireEvent.click(zoom);
  expect(dialog).toHaveAttribute("open");
  const enlarged = within(dialog).getByRole("img");
  expect(enlarged).toHaveAttribute("src", src);
  expect(enlarged).toHaveAttribute("width", "320");
  expect(enlarged).toHaveAttribute("height", "160");
  expect(choice).toHaveAttribute("aria-checked", "false");
  expect(answer).not.toHaveBeenCalled();
  fireEvent.click(within(dialog).getByRole("button", { name: "拡大図を閉じる" }));
  fireEvent.click(thumbnail);
  expect(dialog).not.toHaveAttribute("open");
  expect(answer).toHaveBeenCalledOnce();
});
