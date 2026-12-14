"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import Link from "@/components/navigation/IntentLink";
import { Button } from "@/components/ui/button";
import { practiceCategoryLabel } from "@/lib/questions/practice-session";
import type { CategoryItem } from "./ExamBrowseTabs";

interface Edition {
  key: string;
  label: string;
  count: number;
  categories: CategoryItem[];
}

const selectClass = "min-h-12 w-full min-w-0 rounded-xl border border-border bg-background px-3 text-base text-foreground focus-visible:outline-2 focus-visible:outline-primary";

export function IpCategorySelect({ categories, value, onChange }: {
  categories: CategoryItem[];
  value: string;
  onChange: (category: string) => void;
}) {
  return (
    <label className="grid min-w-0 gap-1 text-sm font-medium">
      分野
      <select className={selectClass} value={value} onChange={event => onChange(event.target.value)}>
        <option value="">すべての分野</option>
        {categories.map(({ category, count }) => category.trim() && (
          <option key={category} value={category}>{practiceCategoryLabel(category, "ip")}（{count}問）</option>
        ))}
      </select>
    </label>
  );
}

export function ipQuizHref(edition: string, category: string, options: { question?: string; wrongOnly?: boolean } = {}) {
  const [year, season] = edition.split("-");
  const returnTo = `/ip/${edition}` + (category ? "#" + new URLSearchParams({ category }) : "");
  const params = new URLSearchParams({ mode: "year", exam: "ip", year, season, session: "am", order: "1", returnTo });
  if (category) params.set("category", category);
  if (options.question) params.set("question", options.question);
  if (options.wrongOnly) {
    params.set("mode", "review");
    params.set("reviewKind", "wrong");
  }
  return "/quiz?" + params;
}

export function IpPracticePicker({ editions, categories }: { editions: Edition[]; categories: CategoryItem[] }) {
  const [key, setKey] = useState("");
  const [category, setCategory] = useState("");
  const edition = editions.find(item => item.key === key);
  const count = category ? edition?.categories.find(item => item.category === category)?.count : edition?.count;

  return (
    <section aria-label="年度と分野で絞り込む" className="mb-6 rounded-2xl border border-border bg-card p-4">
      <h2 className="mb-3 font-bold">年度と分野で絞り込む</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid min-w-0 gap-1 text-sm font-medium">
          年度
          <select className={selectClass} value={key} onChange={event => setKey(event.target.value)}>
            <option value="">年度を選択</option>
            {editions.map(item => (!category || item.categories.some(c => c.category === category)) && (
              <option key={item.key} value={item.key}>{item.label}</option>
            ))}
          </select>
        </label>
        <IpCategorySelect categories={edition?.categories ?? categories} value={category} onChange={setCategory} />
      </div>
      <div className="mt-3" aria-live="polite">
        {edition && count ? (
          <Button asChild size="lg" className="w-full">
            <Link href={ipQuizHref(edition.key, category)}>{count}問を解く<ChevronRight aria-hidden="true" /></Link>
          </Button>
        ) : <Button disabled size="lg" className="w-full">問題を解く</Button>}
      </div>
    </section>
  );
}
