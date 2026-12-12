import { mkdtemp, mkdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fireEvent, render, screen, within } from "@testing-library/react";
import sharp from "sharp";
import { expect, it, vi } from "vitest";
import { DENKO2_2026_PILOT } from "@/data/questions/denko2";
import { trackEvent } from "@/lib/analytics/events";
import { ChoiceButton } from "@/components/quiz/ChoiceButton";
import { QuestionFigures } from "@/components/quiz/QuestionFigures";
import { createQuestionFigureIndex } from "@/scripts/question-figure-dimensions";

vi.mock("@/lib/analytics/events", () => ({ trackEvent: vi.fn() }));

it("renders a question diagram with the source dimensions before the lazy image can load", async () => {
  const root = await mkdtemp(join(tmpdir(), "question-figures-"));
  try {
    const src = DENKO2_2026_PILOT[0].imageUrls![0];
    const asset = join(root, "public", src);
    await mkdir(join(asset, ".."), { recursive: true });
    await sharp({ create: { width: 640, height: 320, channels: 3, background: "#ffffff" } }).png().toFile(asset);
    const [question] = await createQuestionFigureIndex(root)([DENKO2_2026_PILOT[0]]);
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

it.each(["answer", "zoom"] as const)("opens a Denko2 choice diagram shown in the %s button without selecting the answer", (placement) => {
  vi.mocked(trackEvent).mockClear();
  const question = DENKO2_2026_PILOT.find(item => item.qNumber === 10)!;
  const answer = vi.fn();
  const src = question.choiceImageUrls!.ア;
  const imageInAnswer = placement === "answer";
  const { container } = render(<ChoiceButton choiceKey="ア" text={question.choices!.ア!} imageUrl={src}
    imageInAnswer={imageInAnswer} imageDimensions={{ width: 320, height: 160 }}
    imageExam="denko2" revealed={false} correct={false} selected={false} disabled={false} onClick={answer} />);
  const dialog = container.querySelector("dialog")!;
  Object.defineProperty(dialog, "showModal", { value: () => { dialog.open = true; } });
  Object.defineProperty(dialog, "close", { value: () => { dialog.open = false; } });
  const choice = screen.getByRole("radio");
  const zoom = screen.getByRole("button", { name: "図表を拡大して表示（選択肢アの図）" });
  expect(zoom).toHaveTextContent("図表を拡大して表示");
  const thumbnail = within(imageInAnswer ? choice : zoom).getByRole("img");
  expect(within(imageInAnswer ? zoom : choice).queryByRole("img")).not.toBeInTheDocument();
  expect(thumbnail).toHaveAttribute("src", src);
  expect(thumbnail).toHaveAttribute("width", "320");
  expect(thumbnail).toHaveAttribute("height", "160");
  const original = screen.getByRole("link", { name: /原寸画像を開く/ });
  expect(original).toHaveAttribute("href", src);
  expect(choice).not.toContainElement(zoom);
  expect(choice).not.toContainElement(original);
  fireEvent.click(imageInAnswer ? zoom : thumbnail);
  expect(trackEvent).toHaveBeenCalledExactlyOnceWith({ name: "question_figure_zoom_click", exam: "denko2", placement: "choice_figure" });
  expect(dialog).toHaveAttribute("open");
  const enlarged = within(dialog).getByRole("img");
  expect(enlarged).toHaveAttribute("src", src);
  expect(enlarged).toHaveAttribute("width", "320");
  expect(enlarged).toHaveAttribute("height", "160");
  expect(choice).toHaveAttribute("aria-checked", "false");
  expect(answer).not.toHaveBeenCalled();
  fireEvent.click(within(dialog).getByRole("button", { name: "拡大図を閉じる" }));
  fireEvent.click(imageInAnswer ? thumbnail : choice);
  expect(dialog).not.toHaveAttribute("open");
  expect(answer).toHaveBeenCalledOnce();
  expect(trackEvent).toHaveBeenCalledTimes(1);
  original.addEventListener("click", event => event.preventDefault(), { once: true });
  fireEvent.click(original);
  expect(trackEvent).toHaveBeenCalledTimes(2);
  expect(answer).toHaveBeenCalledOnce();
});
