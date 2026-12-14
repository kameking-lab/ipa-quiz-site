import { findQualificationHub, qualificationHubPath } from "@/lib/exam-qualification-hubs";
import { JOURNEY_EXAM_CODES } from "./journey-exam-codes";
import { PRACTICE_PAYWALL_VERSION } from "./paywall";
import { safeQuizReturn } from "./quiz-return";

export function paywallDevice(browser: Pick<Navigator, "userAgent" | "maxTouchPoints">, native: boolean) {
  const { userAgent, maxTouchPoints } = browser;
  if (native || /bot|crawler|spider/i.test(userAgent)) return null;
  if (/iPhone/i.test(userAgent)) {
    return /Safari\//i.test(userAgent) && !/FBAN|FBAV|Instagram|Line\//i.test(userAgent) ? "iphone" : null;
  }
  if (/Android|iPad|iPod|Mobile/i.test(userAgent) || /Macintosh/i.test(userAgent) && maxTouchPoints > 1) return null;
  return /Windows|Macintosh|Linux|CrOS/i.test(userAgent) ? "desktop" : null;
}

const quizFilters = ["mode", "exam", "question", "year", "season", "session", "topic", "category", "scope", "calc", "order", "examGroup", "categoryGroup"];

export function paywallQrHref(origin: string, resumeHref: string, exam?: string | null) {
  const safe = safeQuizReturn(resumeHref);
  const source = new URL(safe && !safe.startsWith("//") ? safe : "/", origin);
  const hub = exam && findQualificationHub(exam);
  const fallback = hub ? qualificationHubPath(hub.slug)
    : JOURNEY_EXAM_CODES.some(code => code === exam) ? `/${exam}` : "/qualifications";
  const url = new URL(fallback, origin);
  const question = source.searchParams.get("question");
  const publicQuiz = source.pathname === "/quiz" && question && /^(year|topic|random)$/.test(source.searchParams.get("mode") ?? "")
    && !source.searchParams.has("ids") && !source.searchParams.has("source");
  const paper = /^\/e-learning\/exams\/[\w-]+\/?$/.test(source.pathname);

  if (source.origin === url.origin && (/^\/q\//.test(source.pathname) || publicQuiz || paper)) {
    url.pathname = source.pathname;
    // Carry only public question selectors, never a desktop search, plan ID or return destination.
    for (const key of publicQuiz ? quizFilters : paper ? ["question"] : []) {
      const value = source.searchParams.get(key);
      if (value) url.searchParams.set(key, value);
    }
    if (url.href.length > 600) {
      url.pathname = fallback;
      url.search = "";
    }
  }
  url.searchParams.set("utm_source", "paywall");
  url.searchParams.set("utm_medium", "qr");
  url.searchParams.set("utm_campaign", PRACTICE_PAYWALL_VERSION);
  return url.href;
}
