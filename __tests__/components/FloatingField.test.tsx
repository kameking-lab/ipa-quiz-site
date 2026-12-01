import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { FloatingField } from "@/components/ui/FloatingField";
import { ContactForm } from "@/app/contact/ContactForm";

afterEach(cleanup);
describe("floating fields", () => {
  it("keeps an explicit accessible label before, during and after typing", () => {
    render(<FloatingField id="example" label="メールアドレス"><input id="example" placeholder="you@example.com" defaultValue="" /></FloatingField>);
    const field = screen.getByLabelText("メールアドレス");
    const label = screen.getByText("メールアドレス");
    expect(label).toHaveAttribute("for", field.id);
    fireEvent.focus(field); fireEvent.change(field, { target: { value: "test@example.com" } }); fireEvent.blur(field);
    expect(screen.getByLabelText("メールアドレス")).toHaveValue("test@example.com");
    expect(label).toBeVisible();
    fireEvent.change(field, { target: { value: "" } }); expect(label).toBeVisible();
  });
  it("retains contact field names and error descriptions", () => {
    render(<ContactForm />);
    const field = screen.getByLabelText(/お問い合わせ内容/);
    fireEvent.change(field, { target: { value: "短い" } });
    fireEvent.submit(field.closest("form")!);
    expect(field).toHaveAttribute("aria-invalid", "true");
    expect(field).toHaveAccessibleDescription("お問い合わせ内容は 5 文字以上でお願いします。");
    expect(field).toHaveFocus();
    expect(screen.getByLabelText(/お名前/)).toBeInTheDocument();
    expect(screen.getByLabelText(/メールアドレス/)).toBeInTheDocument();
  });
  it("moves filled, focused, autofilled and invalid labels with transform and gates transitions", () => {
    const css = readFileSync("app/ui-motion.css", "utf8");
    expect(css).toContain(':is(:focus, :not(:placeholder-shown), :autofill, [aria-invalid="true"]) ~ .k-floating-label');
    expect(css).toContain("transform: translateY(-1.25rem) scale(0.86)");
    const staticCss = css.split("@media (prefers-reduced-motion: no-preference)")[0];
    expect(staticCss).not.toMatch(/transition:|animation:/);
    expect(css).toContain(".k-floating-label { transition: transform 160ms ease-out; }");
  });
});
