import type { ComponentProps } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import IntentLink from "@/components/navigation/IntentLink";

vi.mock("next/link", () => ({
  default: ({ prefetch, ...props }: ComponentProps<"a"> & { prefetch?: boolean }) =>
    <a data-prefetch={prefetch === false ? "off" : "auto"} {...props} />,
}));

it.each(["mouseEnter", "touchStart", "focus"] as const)("warms the current href only after %s", event => {
  const handler = vi.fn();
  const view = render(<IntentLink href="/ip" onMouseEnter={handler} onFocus={handler} onTouchStart={handler}>年度</IntentLink>);
  const link = screen.getByRole("link", { name: "年度" });
  expect(link).toHaveAttribute("href", "/ip");
  expect(link).toHaveAttribute("data-prefetch", "off");
  fireEvent[event](link);
  expect(handler).toHaveBeenCalledOnce();
  expect(link).toHaveAttribute("data-prefetch", "auto");
  view.rerender(<IntentLink href="/ap">年度</IntentLink>);
  expect(link).toHaveAttribute("data-prefetch", "off");
  view.rerender(<IntentLink prefetch={false} href="/ap">年度</IntentLink>);
  fireEvent[event](link);
  expect(link).toHaveAttribute("data-prefetch", "off");
});
