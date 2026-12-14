"use client";

import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import { ReferralPracticeLink } from "@/components/analytics/ReferralPracticeLink";
import { IpCategorySelect, ipQuizHref } from "@/components/exam/IpPracticePicker";
import type { CategoryItem } from "@/components/exam/ExamBrowseTabs";
import { Button } from "@/components/ui/button";
import { QuestionListWithFilter, type SessionGroup } from "./QuestionListWithFilter";

export function IpYearQuestionList({ groups, edition, qualification, categories }: {
  groups: SessionGroup[];
  edition: string;
  qualification: string;
  categories: CategoryItem[];
}) {
  const [selected, setSelected] = useState("");
  useEffect(() => {
    const restore = () => setSelected(new URLSearchParams(window.location.hash.slice(1)).get("category") ?? "");
    restore();
    window.addEventListener("hashchange", restore);
    return () => window.removeEventListener("hashchange", restore);
  }, [edition]);

  const match = selected.trim() ? categories.find(item => item.category === selected) : undefined;
  const category = match?.category ?? "";
  const count = match?.count ?? groups.reduce((sum, group) => sum + group.items.length, 0);
  const visible = category ? groups.map(group => ({
    ...group,
    items: group.items.filter(item => item.category === category).map(item => ({
      ...item, href: ipQuizHref(edition, category, { question: item.id }),
    })),
  })) : groups;

  function selectCategory(value: string) {
    setSelected(value);
    const url = new URL(window.location.href);
    url.hash = value ? new URLSearchParams({ category: value }).toString() : "";
    window.history.replaceState(null, "", url);
  }

  return (
    <>
      <section aria-label="クイズを始める" className="mb-4 grid items-end gap-3 sm:grid-cols-2">
        <IpCategorySelect categories={categories} value={category} onChange={selectCategory} />
        <Button asChild variant="gradient" size="lg" className="w-full">
          <ReferralPracticeLink qualification={qualification} href={ipQuizHref(edition, category)} referralHref={visible[0]?.items[0]?.href ?? null}>
            <span aria-live="polite">{count}問を解く</span>
            <ChevronRight className="size-4" aria-hidden="true" />
          </ReferralPracticeLink>
        </Button>
      </section>
      <QuestionListWithFilter groups={visible} exam="ip" reviewHref={ipQuizHref(edition, category, { wrongOnly: true })} />
    </>
  );
}
