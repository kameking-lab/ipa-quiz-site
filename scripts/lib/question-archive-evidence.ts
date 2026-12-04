import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import sharoushi2023 from "@/data/questions/sharoushi/2023-annual-sources.json";
import type { Question } from "@/lib/questions/types";

const NICHIMU = ["nichimu.or.jp", "www.nichimu.or.jp"];
const JAFP = ["jafp.or.jp", "www.jafp.or.jp"];
const JEMAI = ["www.jemai.or.jp"];

export const OFFICIAL_ARCHIVE_HOSTS: Readonly<Record<string, readonly string[]>> = {
  amateur1: NICHIMU, amateur2: NICHIMU, general1: NICHIMU, general2: NICHIMU,
  "koku-toku": NICHIMU, general3: NICHIMU, maritime1: NICHIMU, maritime2: NICHIMU,
  maritime3: NICHIMU, "aviation-comm": NICHIMU,
  "riku-tech1": NICHIMU, "riku-tech2": NICHIMU,
  "cfp-realestate": JAFP, "cfp-souzoku": JAFP, fp2: JAFP,
  eisei2: ["www.exam.or.jp"],
  "kogai-01": JEMAI, "kogai-taiki-gairon": JEMAI, "kogai-taiki-tokuron": JEMAI,
  "kogai-04": JEMAI, "kogai-taiki-yugai": JEMAI, "kogai-06": JEMAI,
  "kogai-07": JEMAI, "kogai-08": JEMAI, "kogai-09": JEMAI, "kogai-large-water": JEMAI,
  "kogai-11": JEMAI, "kogai-12": JEMAI, "kogai-13": JEMAI, "kogai-14": JEMAI,
  "kogai-15": JEMAI, "kogai-16": JEMAI, "kogai-17": JEMAI, "kogai-18": JEMAI,
  "khk-kikai-otsu": ["www.khk.or.jp", "shiken.khk.or.jp"],
  "rodo-kijun-kantokukan": ["www.jinji.go.jp"],
  sharoushi: ["www.sharosi-siken.or.jp"],
  "chori-center": ["www.pref.gifu.lg.jp"],
  "chori-gunma": ["www.pref.gunma.jp"],
  "chori-kanagawa": ["www.pref.kanagawa.jp"],
  "chori-nagano": ["www.pref.nagano.lg.jp"],
  "chori-nara": ["www.pref.nara.jp"],
  "chori-okinawa": ["www.pref.okinawa.jp"],
  "chori-shizuoka": ["www.pref.shizuoka.jp"],
};

interface OfficialPdf {
  originalUrl: string;
  archiveUrl?: string;
  sha256: string;
}

export interface ArchivePaperEvidence {
  exam: string;
  year: number;
  season: string;
  session: string;
  edition: string;
  sourceIndexUrl?: string;
  question: OfficialPdf;
  answer: OfficialPdf;
  questions: {
    id: string;
    number: number;
    part?: string;
    label: string;
    answer: Question["answer"];
    inlineCapture?: { page: number; normalizedTextSha256: string };
    nativeAnswers?: Record<string, string>;
    scoring?: "credit-for-all";
  }[];
}

export function indexArchiveEvidence(
  papers: readonly ArchivePaperEvidence[],
  verifyStoredPdf: (doc: OfficialPdf) => boolean = () => false,
) {
  const indexed = new Map<string, {
    paper: ArchivePaperEvidence;
    entry: ArchivePaperEvidence["questions"][number];
    storedQuestion: boolean;
    storedAnswer: boolean;
  }>();
  for (const paper of papers) {
    const storedQuestion = verifyStoredPdf(paper.question);
    const storedAnswer = verifyStoredPdf(paper.answer);
    for (const entry of paper.questions) {
      if (indexed.has(entry.id)) throw new Error(`出典台帳で問題IDが重複しています (${entry.id})`);
      indexed.set(entry.id, { paper, entry, storedQuestion, storedAnswer });
    }
  }
  return indexed;
}

export type ArchiveEvidence = ReturnType<typeof indexArchiveEvidence>;

function sharoushi2023ArchivePapers(): ArchivePaperEvidence[] {
  const answerKeys: Record<string, string> = { A: "ア", B: "イ", C: "ウ", D: "エ", E: "オ" };
  const document = ({ url, sha256 }: { url: string; sha256: string }): OfficialPdf => ({
    originalUrl: captureOriginal(url, true) ?? "", archiveUrl: url, sha256,
  });
  const grouped = Map.groupBy(sharoushi2023.selectedQuestions, row => row.session);
  return Array.from(grouped, ([session, rows]) => ({
    exam: "sharoushi", year: 2023, season: "annual", session, edition: "第55回（令和5年度）択一式",
    question: document(sharoushi2023.questionSource),
    answer: document(sharoushi2023.answerSource),
    questions: rows.map(row => ({
      id: row.id, number: row.qNumber, label: `問${row.qNumber}`, answer: answerKeys[row.officialAnswerNumber],
      inlineCapture: { page: row.pdfPage, normalizedTextSha256: row.normalizedTextSha256 },
    })),
  }));
}

export function loadArchiveEvidence(root: string): ArchiveEvidence {
  const path = join(root, "docs", "question-sources", "verified-archive-papers.json");
  const stored = new Map<string, boolean>();
  const papers = JSON.parse(readFileSync(path, "utf8")) as ArchivePaperEvidence[];
  return indexArchiveEvidence([...papers, ...sharoushi2023ArchivePapers()], doc => {
    const match = /^https:\/\/www\.kakomon-ai\.jp\/questions\/source-archive\/nichimu\/([a-f0-9]{64})\.pdf$/u.exec(doc.archiveUrl ?? "");
    if (!match || match[1] !== doc.sha256 || !officialPdfUrl(doc.originalUrl, NICHIMU)) return false;
    const filename = doc.sha256 + ".pdf";
    const previous = stored.get(filename);
    if (previous !== undefined) return previous;
    let valid = false;
    try {
      const bytes = readFileSync(join(root, "public", "questions", "source-archive", "nichimu", filename));
      valid = bytes.subarray(0, 5).toString("ascii") === "%PDF-" &&
        createHash("sha256").update(bytes).digest("hex") === doc.sha256;
    } catch { /* A missing stored file cannot verify the source. */ }
    stored.set(filename, valid);
    return valid;
  });
}

function parseUrl(value: string | undefined): URL | undefined {
  if (!value || /[\s\\]/u.test(value)) return;
  try {
    const url = new URL(value);
    if (!["https:", "http:"].includes(url.protocol) || url.username || url.password || url.port) return;
    return url;
  } catch {
    return;
  }
}

function withoutFragment(url: string | undefined) {
  return url?.split("#", 1)[0];
}

function officialPdfUrl(raw: string | undefined, hosts: readonly string[]) {
  const url = parseUrl(raw);
  return Boolean(url && hosts.includes(url.hostname) && url.pathname.toLowerCase().endsWith(".pdf"));
}

function captureOriginal(raw: string | undefined, allowIdentityCapture = false): string | undefined {
  const capture = /^https:\/\/web\.archive\.org\/web\/(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})(id_)?\/(https?:\/\/.+)$/u.exec(raw ?? "");
  if (!capture || !parseUrl(raw)) return;
  const [, year, month, day, hour, minute, second, modifier, original] = capture;
  if (modifier && !allowIdentityCapture) return;
  const iso = `${year}-${month}-${day}T${hour}:${minute}:${second}.000Z`;
  const date = new Date(iso);
  return Number.isFinite(date.getTime()) && date.toISOString() === iso ? original : undefined;
}

function verifiedDocument(
  doc: OfficialPdf, original: string | undefined, archive: string | undefined, hosts: readonly string[], stored: boolean,
  allowIdentityCapture = false,
) {
  return officialPdfUrl(original, hosts) && doc.originalUrl === withoutFragment(original) &&
    /^[a-f0-9]{64}$/u.test(doc.sha256) && doc.archiveUrl === withoutFragment(archive) &&
    (archive === undefined || stored || captureOriginal(doc.archiveUrl, allowIdentityCapture) === doc.originalUrl);
}

export function sourceUrlRule(value: string): "archived-source" | "rolling-source" | undefined {
  let url: URL;
  try { url = new URL(value); } catch { return; }
  const host = url.hostname.toLowerCase().replace(/\.$/, "");
  if (host === "web.archive.org") return "archived-source";
  if (/^(?:www\.)?nichimu\.or\.jp$/.test(host) && /^\/(?:vc-files\/kshiken\/pdf|kshiken)\/siken\/\d+\//i.test(url.pathname)) {
    return "rolling-source";
  }
}

export function isOfficialPdfCapture(url: string, exam: string): boolean {
  const hosts = Object.hasOwn(OFFICIAL_ARCHIVE_HOSTS, exam) ? OFFICIAL_ARCHIVE_HOSTS[exam] : [];
  return officialPdfUrl(captureOriginal(withoutFragment(url)), hosts);
}

export function verifiedArchiveSource(
  q: Question, evidence: ArchiveEvidence | undefined,
): boolean {
  const hosts = Object.hasOwn(OFFICIAL_ARCHIVE_HOSTS, q.exam) ? OFFICIAL_ARCHIVE_HOSTS[q.exam] : undefined;
  const verified = evidence?.get(q.id);
  if (!hosts || !verified || !q.sourceAttribution?.trim()) return false;
  // 奈良県の調理師試験は令和7年度から関西広域連合実施。旧県試験の出典を転用しない。
  if (q.exam === "chori-nara" && q.year >= 2025) return false;
  const { paper, entry, storedQuestion, storedAnswer } = verified;
  const slots = q.type === "native-b" ? q.nativeB?.slots : undefined;
  const nativeAnswersMatch = slots && entry.nativeAnswers
    ? Object.keys(entry.nativeAnswers).length === slots.length &&
      slots.every(slot => entry.nativeAnswers?.[slot.label] === slot.answer)
    : q.type !== "native-b" && entry.nativeAnswers === undefined;
  const matchesEntry = nativeAnswersMatch && entry.scoring === q.officialScoring?.kind &&
    paper.exam === q.exam && paper.year === q.year && paper.season === q.season &&
    paper.session === q.session && Boolean(paper.edition.trim()) &&
    entry.number === q.qNumber && entry.part === q.part && Boolean(entry.label.trim()) &&
    JSON.stringify(entry.answer) === JSON.stringify(q.answer);
  if (!matchesEntry) return false;
  if (entry.inlineCapture) {
    const { page, normalizedTextSha256 } = entry.inlineCapture;
    const text = (q.question + Object.values(q.choices ?? {}).join("")).normalize("NFKC").replace(/\s/g, "");
    return !q.sourceArchiveUrl && !q.sourceAnswerArchiveUrl &&
      q.sourcePdfUrl === `${paper.question.archiveUrl}#page=${page}` && q.sourceAnswerUrl === paper.answer.archiveUrl &&
      createHash("sha256").update(text).digest("hex") === normalizedTextSha256 &&
      verifiedDocument(paper.question, captureOriginal(withoutFragment(q.sourcePdfUrl), true), q.sourcePdfUrl, hosts, false, true) &&
      verifiedDocument(paper.answer, captureOriginal(q.sourceAnswerUrl, true), q.sourceAnswerUrl, hosts, false, true);
  }
  const allowIdentityCapture = q.exam === "eisei2";
  if (allowIdentityCapture && captureOriginal(paper.sourceIndexUrl, true) === "https://www.exam.or.jp/lckohyo/" &&
      !q.sourceArchiveUrl && !q.sourceAnswerArchiveUrl) {
    return paper.question.originalUrl === paper.answer.originalUrl && paper.question.sha256 === paper.answer.sha256 &&
      verifiedDocument(paper.question, q.sourcePdfUrl, undefined, hosts, false) &&
      verifiedDocument(paper.answer, q.sourceAnswerUrl, undefined, hosts, false);
  }
  return Boolean(q.sourceArchiveUrl) &&
    verifiedDocument(paper.question, q.sourcePdfUrl, q.sourceArchiveUrl, hosts, storedQuestion, allowIdentityCapture) &&
    verifiedDocument(paper.answer, q.sourceAnswerUrl, q.sourceAnswerArchiveUrl, hosts, storedAnswer, allowIdentityCapture) &&
    (Boolean(q.sourceAnswerArchiveUrl) || (q.sourceAnswerUrl?.startsWith("https://") === true && !sourceUrlRule(q.sourceAnswerUrl)));
}
