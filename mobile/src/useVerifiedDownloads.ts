import { useEffect, useState } from "react";
import { filterQuestions } from "@/lib/questions/filter";
import type { Question } from "@/lib/questions/types";
import { downloads, type DownloadIndex } from "./downloads";

interface Verified {
  file: DownloadIndex[string];
  until: number;
  // Retain question bodies only while editing this pack's filters.
  questions?: Question[];
  count: number;
}

export function useVerifiedDownloads(index: DownloadIndex, owner: string | null, active: boolean, selected?: string) {
  const [verified, setVerified] = useState<Record<string, Verified>>({});
  useEffect(() => {
    let controller: AbortController | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    function clear() {
      controller?.abort();
      clearTimeout(timer);
      setVerified({});
    }
    async function verify() {
      clear();
      if (!active || !owner || document.hidden) return;
      controller = new AbortController();
      const {signal} = controller;
      const codes = Object.keys(index).filter(code => (!selected || code === selected) && index[code].owner === owner);
      for (const code of codes) {
        if (signal.aborted) return;
        try {
          const {file, questions, until} = await downloads.inspect(code, signal);
          if (signal.aborted || !until || until <= Date.now() ||
              file.owner !== owner || file.path !== index[code].path) return;
          const quiz = !code.startsWith("library.") && !code.startsWith("material.");
          const count = quiz ? filterQuestions(questions, {mode:"year"}).length : questions.length;
          if (!count) continue;
          const result = {file, count, until, questions: quiz && selected === code ? questions : undefined};
          setVerified(prev => ({...prev, [code]:result}));
          clearTimeout(timer);
          timer = setTimeout(clear, Math.max(0, until - Date.now()));
        } catch { /* A damaged pack must not hide another usable one. */ }
      }
    }
    void verify();
    window.addEventListener("mobile:offline-rights-changed", clear);
    window.addEventListener("mobile:lease-renewed", verify);
    document.addEventListener("visibilitychange", verify);
    return () => {
      controller?.abort();
      clearTimeout(timer);
      window.removeEventListener("mobile:offline-rights-changed", clear);
      window.removeEventListener("mobile:lease-renewed", verify);
      document.removeEventListener("visibilitychange", verify);
    };
  }, [index, owner, active, selected]);

  return (code: string) => {
    const v = verified[code];
    return active && v && v.until > Date.now() && v.file.owner === owner && v.file.path === index[code]?.path ? v : undefined;
  };
}
