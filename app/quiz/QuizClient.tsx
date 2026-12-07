"use client";

import type { ComponentProps } from "react";
import { QuizPlayer } from "@/components/quiz/QuizPlayer";
import { QuizSession } from "./QuizSession";

export function QuizClient(props: Omit<ComponentProps<typeof QuizSession>, "Player">) {
  return <QuizSession {...props} Player={QuizPlayer} />;
}
