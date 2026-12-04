import { getOfficialAnswerPdfUrl, getSafePdfUrl, isPdfDocumentUrl } from "@/lib/exam-config";
import { getQualificationByExamCode } from "@/lib/qualifications/catalog";
import { isIpaTop } from "@/lib/seo/ipa-top";
import type { Question } from "./types";

function httpsUrl(value: string | undefined): URL | undefined {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol === "https:") return url;
  } catch {
    return undefined;
  }
}

function normalizedHost(url: URL): string {
  return url.hostname.replace(/^www\./, "");
}

export function isIpaSourceHost(host: string): boolean {
  return host === "ipa.go.jp" || host.endsWith(".ipa.go.jp");
}

export function isTokyoRegistrationSource(url: string): boolean {
  return httpsUrl(url)?.hostname.replace(/^www\./, "") === "hokeniryo.metro.tokyo.lg.jp";
}

export function questionSourceLinks(question: Question) {
  const ipaExam = isIpaTop(question.exam);
  const catalog = getQualificationByExamCode(question.exam);
  const catalogUrl = httpsUrl(catalog?.officialQuestionsUrl);
  const rawUrl = httpsUrl(question.sourceArchiveUrl ?? question.sourcePdfUrl);
  const publicUrl = ipaExam
    ? httpsUrl(getSafePdfUrl(rawUrl?.href))
    : rawUrl && !isIpaSourceHost(rawUrl.hostname) ? rawUrl : catalogUrl;
  const rawAnswer = httpsUrl(question.sourceAnswerArchiveUrl ?? question.sourceAnswerUrl);
  const answerUrl = httpsUrl(getOfficialAnswerPdfUrl(question.sourcePdfUrl, rawAnswer?.href));
  const listingArchive = question.exam === "eisei2" && question.year === 2025 &&
    question.season === "april" && question.session === "gakka" &&
    question.sourcePdfUrl.split("#")[0] === "https://www.exam.or.jp/wp-content/uploads/2025/04/LC20251115.pdf"
    ? {
        href: "https://web.archive.org/web/20250423082755id_/https://www.exam.or.jp/lckohyo/",
        label: "公式掲載一覧（保存版）",
      }
    : undefined;

  function link(url: URL, kind: "問題" | "正答", archived: boolean) {
    const host = normalizedHost(url);
    let label: string;
    if (archived && isPdfDocumentUrl(url.href)) label = `公式${kind}PDF（保存版）`;
    else if (isPdfDocumentUrl(url.href)) label = `公式${kind}PDF`;
    else if (ipaExam && isIpaSourceHost(host)) label = "IPA公式の過去問一覧";
    else {
      const publisher = isTokyoRegistrationSource(url.href) ? "東京都保健医療局"
        : host === "jmbsc.or.jp" ? "気象業務支援センター"
        : catalogUrl && host === normalizedHost(catalogUrl) ? catalog?.administrator
        : undefined;
      label = `公式${kind}の公開ページ${publisher ? `（${publisher}）` : ""}`;
      if (host === "jmbsc.or.jp" && url.pathname.toLowerCase().endsWith(".zip")) {
        label = "気象業務支援センター公式問題・解答例（ZIP）";
      }
    }
    return { href: url.href, label };
  }

  return {
    question: publicUrl && link(publicUrl, "問題", Boolean(question.sourceArchiveUrl)),
    answer: answerUrl && (ipaExam || !isIpaSourceHost(answerUrl.hostname)) && answerUrl.href !== publicUrl?.href
      ? link(answerUrl, "正答", Boolean(question.sourceAnswerArchiveUrl)) : undefined,
    listingArchive,
  };
}
